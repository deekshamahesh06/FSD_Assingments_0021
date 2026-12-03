const Team = require('../models/Team');
const Project = require('../models/Project');

// @desc    Get user's teams
// @route   GET /api/teams
// @access  Private
const getTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      $or: [{ leader: req.user._id }, { 'members.email': req.user.email }],
    }).populate('leader', 'name email avatar department');

    return res.status(200).json({ success: true, count: teams.length, data: teams });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get team by ID
// @route   GET /api/teams/:id
// @access  Private
const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id).populate('leader', 'name email avatar');
    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found' });
    }
    return res.status(200).json({ success: true, data: team });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add member to team
// @route   POST /api/teams/:id/members
// @access  Private
const addMember = async (req, res) => {
  try {
    const { name, email, role } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const team = await Team.findById(req.params.id);
    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found' });
    }

    // Check if already in team
    const exists = team.members.some((m) => m.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.status(400).json({ success: false, message: 'User is already a member of this team' });
    }

    team.members.push({
      name,
      email: email.toLowerCase(),
      role: role || 'Developer',
    });

    await team.save();

    // Update associated project's memberCount
    await Project.updateMany({ team: team._id }, { memberCount: team.members.length });

    return res.status(200).json({ success: true, message: 'Team member added successfully', data: team });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getTeams,
  getTeamById,
  addMember,
};
