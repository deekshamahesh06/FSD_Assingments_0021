const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
    },
    action: {
      type: String,
      required: true, // e.g., "Dr. Priya Sharma added feedback", "Proposal submitted successfully"
    },
    timeTag: {
      type: String,
      enum: ['TODAY', 'YESTERDAY', 'THIS WEEK', 'EARLIER'],
      default: 'TODAY',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Activity', activitySchema);
