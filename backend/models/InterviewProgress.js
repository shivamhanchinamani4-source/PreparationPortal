const mongoose = require('mongoose');

const interviewProgressSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Student reference is required'],
    unique: true,
    index: true
  },
  completedQuestions: {
    type: [String],
    default: []
  },
  bookmarks: {
    type: [String],
    default: []
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('InterviewProgress', interviewProgressSchema);
