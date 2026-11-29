const mongoose = require('mongoose');

const SUPPORTED_LANGUAGES = ['c', 'cpp', 'java', 'python'];
const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

const codingProblemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide problem title'],
    trim: true,
    unique: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  slug: {
    type: String,
    required: [true, 'Please provide problem slug'],
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  difficulty: {
    type: String,
    required: [true, 'Please specify difficulty level'],
    enum: {
      values: DIFFICULTY_LEVELS,
      message: '{VALUE} is not a valid difficulty level'
    },
    index: true
  },
  category: {
    type: String,
    required: [true, 'Please specify problem category'],
    trim: true,
    index: true
  },
  topic: {
    type: String,
    required: [true, 'Please specify technical topic'],
    trim: true,
    index: true
  },
  supportedLanguages: {
    type: [String],
    default: SUPPORTED_LANGUAGES,
    validate: {
      validator: function(langs) {
        return Array.isArray(langs) && langs.every(l => SUPPORTED_LANGUAGES.includes(l));
      },
      message: 'One or more specified languages are not supported'
    }
  },
  description: {
    type: String,
    required: [true, 'Please provide problem description'],
    trim: true
  },
  inputFormat: {
    type: String,
    required: [true, 'Please describe input format'],
    trim: true
  },
  outputFormat: {
    type: String,
    required: [true, 'Please describe output format'],
    trim: true
  },
  constraints: {
    type: [String],
    default: []
  },
  starterCode: {
    c: { type: String, default: '' },
    cpp: { type: String, default: '' },
    java: { type: String, default: '' },
    python: { type: String, default: '' }
  },
  sampleTestCases: [
    {
      input: {
        type: String,
        required: [true, 'Sample input is required']
      },
      output: {
        type: String,
        required: [true, 'Sample output is required']
      },
      explanation: {
        type: String,
        default: ''
      }
    }
  ],
  hiddenTestCases: {
    type: [
      {
        input: {
          type: String,
          required: [true, 'Hidden test case input is required']
        },
        expectedOutput: {
          type: String,
          required: [true, 'Hidden test case expected output is required']
        }
      }
    ],
    select: false // CRITICAL SECURITY GUARD: Never returned in default queries
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Composite index for fast listing and filtering
codingProblemSchema.index({ difficulty: 1, category: 1, topic: 1 });

// Static constants attached to model for application-wide reuse
codingProblemSchema.statics.SUPPORTED_LANGUAGES = SUPPORTED_LANGUAGES;
codingProblemSchema.statics.DIFFICULTY_LEVELS = DIFFICULTY_LEVELS;

module.exports = mongoose.model('CodingProblem', codingProblemSchema);
