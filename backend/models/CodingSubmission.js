const mongoose = require('mongoose');

const SUBMISSION_STATUSES = [
  'Accepted',
  'Wrong Answer',
  'Compilation Error',
  'Time Limit Exceeded',
  'Memory Limit Exceeded',
  'Runtime Error'
];

const SUPPORTED_LANGUAGES = ['c', 'cpp', 'java', 'python'];

const codingSubmissionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Student ID reference is required'],
    index: true
  },
  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CodingProblem',
    required: [true, 'Coding problem reference is required'],
    index: true
  },
  problemTitle: {
    type: String,
    required: [true, 'Problem title is required'],
    trim: true
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: ['Easy', 'Medium', 'Hard'],
    index: true
  },
  language: {
    type: String,
    required: [true, 'Programming language is required'],
    enum: {
      values: SUPPORTED_LANGUAGES,
      message: '{VALUE} is not a supported programming language'
    },
    index: true
  },
  code: {
    type: String,
    required: [true, 'Submitted source code is required']
  },
  status: {
    type: String,
    required: [true, 'Submission status is required'],
    enum: {
      values: SUBMISSION_STATUSES,
      message: '{VALUE} is not a valid submission status'
    },
    index: true
  },
  totalTestCases: {
    type: Number,
    required: [true, 'Total test cases count is required'],
    min: [1, 'Total test cases must be at least 1']
  },
  passedTestCases: {
    type: Number,
    required: [true, 'Passed test cases count is required'],
    min: [0, 'Passed test cases cannot be negative']
  },
  executionTimeMs: {
    type: Number,
    default: 0,
    min: [0, 'Execution time cannot be negative']
  },
  compileOutput: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

// Composite index for rapid student progress aggregation and history isolation
codingSubmissionSchema.index({ student: 1, problem: 1, status: 1 });
codingSubmissionSchema.index({ student: 1, createdAt: -1 });

// Static constants attached to model
codingSubmissionSchema.statics.SUBMISSION_STATUSES = SUBMISSION_STATUSES;
codingSubmissionSchema.statics.SUPPORTED_LANGUAGES = SUPPORTED_LANGUAGES;

module.exports = mongoose.model('CodingSubmission', codingSubmissionSchema);
