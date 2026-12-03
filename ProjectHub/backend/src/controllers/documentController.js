const Document = require('../models/Document');
const Project = require('../models/Project');
const Activity = require('../models/Activity');

// @desc    Get all documents for user's projects or all documents if faculty
// @route   GET /api/documents
// @access  Private
const getDocuments = async (req, res) => {
  try {
    let query = {};
    if (req.query.projectId) {
      query.project = req.query.projectId;
    } else if (req.user.role === 'student') {
      const userProjects = await Project.find({ student: req.user._id }).select('_id');
      const projectIds = userProjects.map((p) => p._id);
      query = { $or: [{ uploadedBy: req.user._id }, { project: { $in: projectIds } }] };
    }

    const documents = await Document.find(query)
      .populate('project', 'title category status')
      .populate('uploadedBy', 'name email avatar role')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: documents.length, data: documents });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload new document
// @route   POST /api/documents/upload
// @access  Private
const uploadDocument = async (req, res) => {
  try {
    const { title, projectId, category } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ success: false, message: 'Please attach a document file' });
    }

    let project = null;
    if (projectId) {
      project = await Project.findById(projectId);
    }
    if (!project) {
      // Find default student project
      project = await Project.findOne({ student: req.user._id });
    }

    const document = await Document.create({
      title: title || file.originalname,
      originalName: file.originalname,
      fileName: file.filename,
      fileUrl: `/uploads/${file.filename}`,
      fileType: file.mimetype.split('/')[1] || 'pdf',
      fileSize: file.size,
      project: project ? project._id : null,
      uploadedBy: req.user._id,
      category: category || 'Proposal',
    });

    if (project) {
      // update project milestone 3 'Docs Uploaded' to completed if not already
      if (project.milestones && project.milestones[2]) {
        project.milestones[2].status = 'completed';
        project.milestones[2].completedAt = new Date();
        await project.save();
      }

      await Activity.create({
        user: req.user._id,
        project: project._id,
        action: `Uploaded document: "${document.title}"`,
        timeTag: 'TODAY',
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Document uploaded successfully',
      data: document,
    });
  } catch (error) {
    console.error('uploadDocument error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete document
// @route   DELETE /api/documents/:id
// @access  Private
const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: 'Document not found' });
    }
    await doc.deleteOne();
    return res.status(200).json({ success: true, message: 'Document deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDocuments,
  uploadDocument,
  deleteDocument,
};
