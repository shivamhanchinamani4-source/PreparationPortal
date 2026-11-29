const mongoose = require('mongoose');

const SUPPORTED_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

const aptitudeQuestionSchema = new mongoose.Schema({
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
    required: [true, 'Please provide a step-by-step explanation'],
    trim: true,
    select: false // Never exposed in regular question queries
  },
  category: {
    type: String,
    required: [true, 'Please specify category'],
    enum: {
      values: SUPPORTED_CATEGORIES,
      message: '{VALUE} is not a supported aptitude category'
    }
  },
  difficulty: {
    type: String,
    required: [true, 'Please specify difficulty level'],
    enum: {
      values: ['Easy', 'Medium', 'Hard'],
      message: '{VALUE} is not a valid difficulty level'
    }
  },
  topic: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Indexing for high-performance category and difficulty filtering
aptitudeQuestionSchema.index({ category: 1, difficulty: 1 });

// Compound unique index to prevent duplicate questions within a category
aptitudeQuestionSchema.index({ category: 1, question: 1 }, { unique: true });

// Attach supported categories static constant to model for reuse
aptitudeQuestionSchema.statics.SUPPORTED_CATEGORIES = SUPPORTED_CATEGORIES;

module.exports = mongoose.model('AptitudeQuestion', aptitudeQuestionSchema);
