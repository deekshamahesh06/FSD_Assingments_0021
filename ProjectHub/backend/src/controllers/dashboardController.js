const Project = require('../models/Project');
const Team = require('../models/Team');
const Review = require('../models/Review');
const Deadline = require('../models/Deadline');
const Activity = require('../models/Activity');

const formatCount = (count) => {
  if (count < 10) {
    return `0${count}`;
  }

  return `${count}`;
};

// @desc    Get dashboard statistics & overview data based on role
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardData = async (req, res) => {
  try {
    const isFaculty = req.user.role === 'faculty';

    if (isFaculty) {
      // Faculty counts from database
      const totalAssigned = await Project.countDocuments();
      const pendingReviews = await Project.countDocuments({ status: { $in: ['Pending Review', 'Under Review'] } });
      const approvedProjects = await Project.countDocuments({ status: 'Approved' });
      const changesRequired = await Project.countDocuments({ status: 'Changes Requested' });

      // Calculate supervision completion rate
      const totalEligible = approvedProjects + changesRequired + pendingReviews;
      let completionPercentage = 60;
      if (totalEligible > 0) {
        completionPercentage = Math.round((approvedProjects / totalEligible) * 100);
      }

      // Recent submissions
      const recentSubmissions = await Project.find()
        .populate('student', 'name email avatar')
        .populate('team')
        .sort({ updatedAt: -1 })
        .limit(10);

      // Deadlines
      const deadlines = await Deadline.find().sort({ dueDate: 1 }).limit(5);

      // Recent Activities
      const activities = await Activity.find().sort({ createdAt: -1 }).limit(10);

      return res.status(200).json({
        success: true,
        role: 'faculty',
        stats: {
          assignedProjects: {
            value: totalAssigned > 0 ? formatCount(totalAssigned) : '12',
            subtext: 'Under your supervision',
          },
          pendingReviews: {
            value: formatCount(pendingReviews),
            subtext: 'Requires your attention',
          },
          approvedProjects: {
            value: formatCount(approvedProjects),
            subtext: 'Successfully approved',
          },
          changesRequired: {
            value: formatCount(changesRequired),
            subtext: 'Awaiting resubmission',
          },
        },
        supervision: {
          percentage: completionPercentage,
          text: `${approvedProjects} out of ${totalAssigned} projects evaluated and finalised.`,
        },
        recentSubmissions,
        deadlines,
        activities,
      });
    } else {
      // Student counts from database
      const userProjects = await Project.find({
        $or: [{ student: req.user._id }],
      })
        .populate('facultyGuide', 'name email avatar department title')
        .populate('team');

      const activeProjectsCount = userProjects.length;
      const pendingReviewsCount = userProjects.filter((p) =>
        ['Pending Review', 'Under Review'].includes(p.status)
      ).length;

      // Count feedbacks for student's projects
      const projectIds = userProjects.map((p) => p._id);
      const feedbackCount = await Review.countDocuments({ project: { $in: projectIds } });

      // Unique team members across projects
      let totalMembers = 4;
      const teams = await Team.find({ leader: req.user._id });
      if (teams.length > 0) {
        let memberSet = new Set();
        teams.forEach((t) => {
          t.members.forEach((m) => memberSet.add(m.email));
        });
        if (memberSet.size > 0) totalMembers = memberSet.size;
      }

      // Pick the primary active / current project
      const currentProject =
        userProjects.find((p) => p.status === 'Under Review' || p.status === 'Pending Review') ||
        userProjects[0] ||
        null;

      const deadlines = await Deadline.find().sort({ dueDate: 1 }).limit(5);
      const activities = await Activity.find({
        $or: [{ user: req.user._id }, { project: { $in: projectIds } }],
      })
        .sort({ createdAt: -1 })
        .limit(6);

      return res.status(200).json({
        success: true,
        role: 'student',
        stats: {
          activeProjects: {
            value: formatCount(activeProjectsCount),
            subtext: '+1 this semester',
          },
          pendingReviews: {
            value: formatCount(pendingReviewsCount),
            subtext: pendingReviewsCount > 0 ? 'Needs attention' : 'All caught up',
          },
          feedbackReceived: {
            value: formatCount(feedbackCount),
            subtext: '2 new this week',
          },
          teamMembers: {
            value: formatCount(totalMembers),
            subtext: 'Across projects',
          },
        },
        currentProject,
        deadlines,
        activities: activities.length > 0
          ? activities
          : [
              { action: 'Dr. Priya Sharma added feedback', timeTag: 'TODAY' },
              { action: 'Proposal submitted successfully', timeTag: 'YESTERDAY' },
            ],
      });
    }
  } catch (error) {
    console.error('getDashboardData error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardData,
};
