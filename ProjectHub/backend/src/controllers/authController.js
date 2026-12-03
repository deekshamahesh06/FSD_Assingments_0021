const User = require('../models/User');
const jwt = require('jsonwebtoken');
const os = require('os');

const buildDeviceEmail = () => {
  const username = process.env.USER || process.env.USERNAME || os.userInfo().username || 'projecthub-user';
  const sanitizedUsername = String(username)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .replace(/\.+/g, '.')
    .replace(/-+/g, '-')
    .replace(/^\.|\.$/g, '') || 'projecthub-user';

  const hostname = os.hostname() || 'local-device';
  const sanitizedHostname = String(hostname)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9.-]/g, '')
    .replace(/\.+/g, '.')
    .replace(/^-+|-+$/g, '') || 'local-device';

  return `${sanitizedUsername}@${sanitizedHostname}`;
};

const buildDeviceName = (name, role) => {
  if (name && name.trim()) return name.trim();

  const username = process.env.USER || process.env.USERNAME || os.userInfo().username || 'ProjectHub User';
  const safeUsername = String(username)
    .trim()
    .replace(/[_.-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const titleCased = safeUsername
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');

  if (role === 'faculty') {
    return titleCased || 'Faculty User';
  }

  return titleCased || 'Student User';
};

// Generate JWT token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'projecthub_super_secret_jwt_key_2026_academic_portal', {
    expiresIn: '30d',
  });
};

const getPublicUser = (user) => {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    studentId: user.studentId,
    facultyId: user.facultyId,
    avatar: user.avatar,
  };
};

// @desc    Register student or faculty
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, role, department, studentId, facultyId } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    const assignedRole = role === 'faculty' ? 'faculty' : 'student';
    const avatar = assignedRole === 'student' ? '/assets/alex_johnson.jpg' : '/assets/priya_sharma.jpg';

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      role: assignedRole,
      department: department || 'Computer Science & Engineering',
      studentId: studentId || (assignedRole === 'student' ? 'STU-2026-' + Math.floor(1000 + Math.random() * 9000) : ''),
      facultyId: facultyId || (assignedRole === 'faculty' ? 'FAC-8042' : ''),
      avatar,
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error during registration' });
  }
};

// @desc    Login user (Student or Faculty)
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide both email and password' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'No account found for this email. Please sign up first.',
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Incorrect password.' });
    }

    // Role check: if specific tab was selected in frontend, check if role matches or adjust
    if (role && user.role !== role) {
      return res.status(400).json({
        success: false,
        message: `This account is registered as a ${user.role}. Please switch to the ${user.role.charAt(0).toUpperCase() + user.role.slice(1)} tab.`,
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error during login' });
  }
};

// @desc    Google Sign In (Integrated simulated or real OAuth payload)
// @route   POST /api/auth/google
// @access  Public
const googleLogin = async (req, res) => {
  try {
    const { email, name, role = 'student', googleId, avatar } = req.body;

    const fallbackEmail = buildDeviceEmail();
    const fallbackName = buildDeviceName(name, role);
    const targetEmail = String(email || fallbackEmail).trim().toLowerCase();
    const targetName = String(name || fallbackName).trim();

    let user = await User.findOne({ email: targetEmail });

    if (!user) {
      user = await User.create({
        name: targetName || (role === 'student' ? 'Alex Johnson' : 'Dr. Priya Sharma'),
        email: targetEmail,
        password: 'GoogleOAuthPassword_' + Math.random().toString(36),
        role: role,
        googleId: googleId || 'google_' + Date.now(),
        avatar: avatar || (role === 'student' ? '/assets/alex_johnson.jpg' : '/assets/priya_sharma.jpg'),
        department: 'Computer Science & Engineering',
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Google authentication successful',
      token,
      user: getPublicUser(user),
    });
  } catch (error) {
    console.error('Google login error:', error);
    return res.status(500).json({ success: false, message: 'Google authentication failed' });
  }
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide an email address' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No account registered with this email' });
    }

    // In production, an email would be sent. Here we provide a reset token and message
    const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'projecthub_super_secret_jwt_key_2026_academic_portal', { expiresIn: '15m' });

    return res.status(200).json({
      success: true,
      message: 'Password reset link generated. Follow instructions to reset your password.',
      resetToken,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: 'Token and new password required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'projecthub_super_secret_jwt_key_2026_academic_portal');
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password has been reset successfully. You may now log in.',
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { name, department, phone, bio } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (department) user.department = department;
    if (phone) user.phone = phone;
    if (bio) user.bio = bio;

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        avatar: user.avatar,
        phone: user.phone,
        bio: user.bio,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  register,
  login,
  googleLogin,
  forgotPassword,
  resetPassword,
  getMe,
  updateProfile,
};
