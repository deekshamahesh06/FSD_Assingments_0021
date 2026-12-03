const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  reviewProject,
  updateMilestones,
} = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getProjects)
  .post(protect, authorize('student', 'faculty'), createProject);

router.route('/:id')
  .get(protect, getProjectById);

router.route('/:id/review')
  .post(protect, authorize('faculty'), reviewProject);

router.route('/:id/milestones')
  .patch(protect, updateMilestones);

module.exports = router;
