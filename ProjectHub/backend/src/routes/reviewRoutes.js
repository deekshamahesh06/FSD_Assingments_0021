const express = require('express');
const router = express.Router();
const { getReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getReviews);

module.exports = router;
