const express = require('express');
const router = express.Router();
const { getTeams, getTeamById, addMember } = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getTeams);

router.route('/:id')
  .get(protect, getTeamById);

router.route('/:id/members')
  .post(protect, addMember);

module.exports = router;
