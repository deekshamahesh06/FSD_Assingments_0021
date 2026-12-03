const Review = require('../models/Review');
const Project = require('../models/Project');

// @desc    Get all reviews and feedback
// @route   GET /api/reviews
// @access  Private
const getReviews = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'student') {
      const studentProjects = await Project.find({ student: req.user._id }).select('_id');
      query.project = { $in: studentProjects.map((p) => p._id) };
    } else if (req.user.role === 'faculty') {
      query.faculty = req.user._id;
    }

    const reviews = await Review.find(query)
      .populate('project', 'title category status student')
      .populate('faculty', 'name email avatar department title')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: reviews.length, data: reviews });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getReviews,
};
