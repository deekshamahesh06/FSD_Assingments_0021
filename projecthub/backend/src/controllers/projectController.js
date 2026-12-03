const Project = require('../models/Project');
const Team = require('../models/Team');
const User = require('../models/User');
const Review = require('../models/Review');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');

// @desc    Get all projects (role-aware & filterable)
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    const { status, search, category } = req.query;
    let query = {};

    if (req.user.role === 'student') {
      // Find projects where the user is the leader or in the project team
      query.$or = [{ student: req.user._id }];
    } else if (req.user.role === 'faculty') {
      // Faculty sees projects assigned to them or all in department
      query.$or = [{ facultyGuide: req.user._id }, { facultyGuide: { $exists: true } }];
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { teamName: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
        ],
      });
    }

    const projects = await Project.find(query)
      .populate('student', 'name email avatar studentId')
      .populate('facultyGuide', 'name email avatar department title')
      .populate('team')
      .sort({ updatedAt: -1 });

    return res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    console.error('getProjects error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single project by ID with details
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('student', 'name email avatar studentId department')
      .populate('facultyGuide', 'name email avatar department title')
      .populate('team');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Also fetch reviews for this project
    const reviews = await Review.find({ project: project._id })
      .populate('faculty', 'name avatar department')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: { ...project.toObject(), reviews } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit a new project proposal
// @route   POST /api/projects
// @access  Private (Student)
const createProject = async (req, res) => {
  try {
    const { title, tagline, description, category, facultyGuideId, teamName, memberCount, objectives, techStack } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    // Default faculty guide if not provided
    let faculty = null;
    if (facultyGuideId) {
      faculty = await User.findById(facultyGuideId);
    }
    if (!faculty) {
      faculty = await User.findOne({ role: 'faculty' });
    }

    // Create Team record
    const team = await Team.create({
      name: teamName || 'Team ' + title.split(' ')[0],
      leader: req.user._id,
      inviteCode: 'TEAM-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      members: [
        {
          user: req.user._id,
          name: req.user.name,
          email: req.user.email,
          role: 'Team Lead',
        },
      ],
    });

    let parsedObjectives = [
      'Deliver MVP implementation',
      'Achieve 95% user satisfaction',
      'Complete deployment with CI/CD',
    ];

    if (Array.isArray(objectives)) {
      parsedObjectives = objectives;
    } else if (typeof objectives === 'string') {
      parsedObjectives = objectives.split('\n').filter((objective) => objective.trim());
    }

    let parsedTechStack = ['React', 'Node.js', 'Express', 'MongoDB'];

    if (Array.isArray(techStack)) {
      parsedTechStack = techStack;
    } else if (typeof techStack === 'string') {
      parsedTechStack = techStack
        .split(',')
        .map((technology) => technology.trim())
        .filter(Boolean);
    }

    const project = await Project.create({
      title,
      tagline: tagline || '',
      description,
      category: category || 'Web & AI',
      student: req.user._id,
      facultyGuide: faculty ? faculty._id : req.user._id,
      team: team._id,
      teamName: team.name,
      memberCount: memberCount || 4,
      status: 'Pending Review',
      progress: 40,
      objectives: parsedObjectives,
      techStack: parsedTechStack,
      milestones: [
        { title: 'Team Created', order: 1, status: 'completed', completedAt: new Date() },
        { title: 'Proposal Submitted', order: 2, status: 'completed', completedAt: new Date() },
        { title: 'Docs Uploaded', order: 3, status: 'completed', completedAt: new Date() },
        { title: 'Faculty Review', order: 4, status: 'in_progress', completedAt: null },
        { title: 'Final Approval', order: 5, status: 'pending', completedAt: null },
      ],
    });

    // Create Activity
    await Activity.create({
      user: req.user._id,
      project: project._id,
      action: `Proposal submitted: "${project.title}"`,
      timeTag: 'TODAY',
    });

    // Notify Faculty
    if (faculty) {
      await Notification.create({
        recipient: faculty._id,
        sender: req.user._id,
        title: 'New Project Proposal Submitted',
        message: `${req.user.name} submitted a new proposal "${project.title}" for review.`,
        type: 'submission',
        project: project._id,
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Project proposal submitted successfully',
      data: project,
    });
  } catch (error) {
    console.error('createProject error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Faculty review & approval action
// @route   POST /api/projects/:id/review
// @access  Private (Faculty)
const reviewProject = async (req, res) => {
  try {
    const { status, comments, strengths, suggestedImprovements, rubricScores } = req.body;
    const project = await Project.findById(req.params.id).populate('student');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const validStatuses = ['Approved', 'Changes Requested', 'Under Review'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status provided' });
    }

    // Save Review
    const review = await Review.create({
      project: project._id,
      faculty: req.user._id,
      status,
      comments: comments || 'Reviewed by faculty advisor.',
      strengths: strengths || 'Clear project objectives and strong technology choices.',
      suggestedImprovements: suggestedImprovements || '',
      rubricScores: rubricScores || {
        feasibility: 4,
        innovation: 5,
        technicalDepth: 4,
        documentation: 4,
      },
    });

    // Update project status and milestones
    project.status = status;
    project.feedbackCount = (project.feedbackCount || 0) + 1;

    if (status === 'Approved') {
      project.progress = 100;
      project.milestones.forEach((m) => {
        m.status = 'completed';
        if (!m.completedAt) m.completedAt = new Date();
      });
    } else if (status === 'Changes Requested') {
      project.progress = 60;
      project.milestones[3].status = 'in_progress';
      project.milestones[4].status = 'pending';
    } else {
      project.progress = 80;
    }

    await project.save();

    // Log Activity
    await Activity.create({
      user: req.user._id,
      project: project._id,
      action: `${req.user.name} added feedback (${status})`,
      timeTag: 'TODAY',
    });

    // Notify Student
    await Notification.create({
      recipient: project.student._id,
      sender: req.user._id,
      title: `Project Status: ${status}`,
      message: `${req.user.name} has marked your project "${project.title}" as ${status}. Review the feedback details.`,
      type: 'feedback',
      project: project._id,
    });

    return res.status(200).json({
      success: true,
      message: `Project review recorded as '${status}'`,
      data: { project, review },
    });
  } catch (error) {
    console.error('reviewProject error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update project progress / milestone
// @route   PATCH /api/projects/:id/milestones
// @access  Private
const updateMilestones = async (req, res) => {
  try {
    const { milestoneIndex, status } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (milestoneIndex >= 0 && milestoneIndex < project.milestones.length) {
      project.milestones[milestoneIndex].status = status;
      if (status === 'completed') {
        project.milestones[milestoneIndex].completedAt = new Date();
      }

      // calculate progress
      const completedCount = project.milestones.filter((m) => m.status === 'completed').length;
      project.progress = Math.round((completedCount / project.milestones.length) * 100);
      await project.save();
    }

    return res.status(200).json({ success: true, data: project });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  reviewProject,
  updateMilestones,
};
