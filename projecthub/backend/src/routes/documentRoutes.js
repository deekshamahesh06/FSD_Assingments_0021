const express = require('express');
const router = express.Router();
const { getDocuments, uploadDocument, deleteDocument } = require('../controllers/documentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
  .get(protect, getDocuments);

router.post('/upload', protect, upload.single('file'), uploadDocument);

router.route('/:id')
  .delete(protect, deleteDocument);

module.exports = router;
