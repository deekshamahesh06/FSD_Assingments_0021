const mongoose = require('mongoose');

const deadlineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    daysRemaining: {
      type: String,
      default: '',
    },
    badgeVariant: {
      type: String,
      enum: ['amber', 'purple', 'blue', 'green'],
      default: 'amber',
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
    },
    category: {
      type: String,
      default: 'General',
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Deadline', deadlineSchema);
