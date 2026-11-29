const mongoose = require('mongoose');
const User = require('./User');

const SUPPORTED_BRANCHES = User.SUPPORTED_BRANCHES || [
  'CSE',
  'ISE',
  'ECE',
  'EEE',
  'Mechanical',
  'Civil',
  'AI & ML',
  'AI & DS',
  'Chemical',
  'Biotechnology',
  'Automobile',
  'Aerospace',
  'Robotics & Automation'
];

const technicalQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Please provide question text'],
    trim: true
  },
  options: {
    type: [String],
    required: [true, 'Please provide 4 answer options'],
    validate: {
      validator: function(opts) {
        return Array.isArray(opts) && opts.length === 4;
      },
      message: 'Question must have exactly four options'
    }
  },
  answer: {
    type: Number,
    required: [true, 'Please provide correct answer index (0-3)'],
    min: 0,
    max: 3,
    select: false // Never exposed in regular question queries
  },
  explanation: {
    type: String,
    required: [true, 'Please provide step-by-step explanation'],
    trim: true,
    select: false // Never exposed in regular question queries
  },
  branch: {
    type: String,
    required: [true, 'Please specify engineering branch'],
    enum: {
      values: SUPPORTED_BRANCHES,
      message: '{VALUE} is not a supported engineering branch'
    },
    index: true
  },
  subject: {
    type: String,
    required: [true, 'Please specify technical subject'],
    trim: true,
    index: true
  },
  topic: {
    type: String,
    required: [true, 'Please specify topic'],
    trim: true
  },
  difficulty: {
    type: String,
    required: [true, 'Please specify difficulty level'],
    enum: {
      values: ['Easy', 'Medium', 'Hard'],
      message: '{VALUE} is not a valid difficulty level'
    },
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Composite index for rapid branch, subject, and difficulty filtered querying
technicalQuestionSchema.index({ branch: 1, subject: 1, difficulty: 1 });

// Unique compound index preventing duplicate questions within the same engineering branch
technicalQuestionSchema.index({ branch: 1, question: 1 }, { unique: true });

module.exports = mongoose.model('TechnicalQuestion', technicalQuestionSchema);
