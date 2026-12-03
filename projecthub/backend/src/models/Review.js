const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['Approved', 'Changes Requested', 'Under Review'],
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4,
    },
    comments: {
      type: String,
      required: [true, 'Please provide review comments'],
    },
    strengths: {
      type: String,
      default: '',
    },
    suggestedImprovements: {
      type: String,
      default: '',
    },
    rubricScores: {
      feasibility: { type: Number, default: 4 },
      innovation: { type: Number, default: 5 },
      technicalDepth: { type: Number, default: 4 },
      documentation: { type: Number, default: 4 },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Review', reviewSchema);
