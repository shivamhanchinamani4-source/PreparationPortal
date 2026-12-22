const mongoose = require('mongoose');

const SUPPORTED_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

const SUPPORTED_TOPICS = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability'
];

const SUPPORTED_DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Advanced'];

const aptitudeQuestionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    trim: true,
    unique: true,
    sparse: true // Preserves backward compatibility with legacy docs before ID backfill
  },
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
      values: SUPPORTED_DIFFICULTIES,
      message: '{VALUE} is not a valid difficulty level'
    }
  },
  topic: {
    type: String,
    trim: true,
    index: true
  },
  subtopic: {
    type: String,
    trim: true,
    index: true
  },
  marks: {
    type: Number,
    default: 1,
    min: [1, 'Marks must be at least 1'],
    max: [10, 'Marks cannot exceed 10']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Indexing for high-performance category, topic, subtopic, and difficulty filtering
aptitudeQuestionSchema.index({ category: 1, difficulty: 1 });
aptitudeQuestionSchema.index({ topic: 1, subtopic: 1, difficulty: 1 });
aptitudeQuestionSchema.index({ subtopic: 1, difficulty: 1 });

// Compound unique index to prevent duplicate questions within a category
aptitudeQuestionSchema.index({ category: 1, question: 1 }, { unique: true });

// Text index for fast keyword search
aptitudeQuestionSchema.index({
  question: 'text',
  topic: 'text',
  subtopic: 'text',
  category: 'text'
});

// Attach supported constants to model for reuse
aptitudeQuestionSchema.statics.SUPPORTED_CATEGORIES = SUPPORTED_CATEGORIES;
aptitudeQuestionSchema.statics.SUPPORTED_TOPICS = SUPPORTED_TOPICS;
aptitudeQuestionSchema.statics.SUPPORTED_DIFFICULTIES = SUPPORTED_DIFFICULTIES;

module.exports = mongoose.model('AptitudeQuestion', aptitudeQuestionSchema);
