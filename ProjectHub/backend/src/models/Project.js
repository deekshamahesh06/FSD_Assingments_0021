const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed'],
    default: 'pending',
  },
  completedAt: {
    type: Date,
    default: null,
  },
});

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a project title'],
      trim: true,
    },
    tagline: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Please provide a project description'],
    },
    category: {
      type: String,
      default: 'Web & AI',
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    facultyGuide: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
    },
    teamName: {
      type: String,
      default: 'Innovators',
    },
    memberCount: {
      type: Number,
      default: 4,
    },
    status: {
      type: String,
      enum: ['Draft', 'Pending Review', 'Under Review', 'Approved', 'Changes Requested', 'Completed'],
      default: 'Pending Review',
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    milestones: {
      type: [milestoneSchema],
      default: [
        { title: 'Team Created', order: 1, status: 'completed', completedAt: new Date() },
        { title: 'Proposal Submitted', order: 2, status: 'completed', completedAt: new Date() },
        { title: 'Docs Uploaded', order: 3, status: 'completed', completedAt: new Date() },
        { title: 'Faculty Review', order: 4, status: 'in_progress', completedAt: null },
        { title: 'Final Approval', order: 5, status: 'pending', completedAt: null },
      ],
    },
    objectives: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      default: ['React', 'Node.js', 'Express', 'MongoDB'],
    },
    submissionDate: {
      type: Date,
      default: Date.now,
    },
    feedbackCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Project', projectSchema);
