const mongoose = require('mongoose');

const SUPPORTED_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

const aptitudeResultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  category: {
    type: String,
    required: [true, 'Please specify test category'],
    enum: SUPPORTED_CATEGORIES
  },
  totalQuestions: {
    type: Number,
    required: true,
    min: 1
  },
  attempted: {
    type: Number,
    required: true,
    min: 0
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  incorrect: {
    type: Number,
    required: true,
    min: 0
  },
  accuracy: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  details: [
    {
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AptitudeQuestion',
        required: true
      },
      question: {
        type: String,
        required: true
      },
      options: {
        type: [String],
        required: true
      },
      selectedOption: {
        type: Number,
        default: null
      },
      correctAnswer: {
        type: Number,
        required: true
      },
      isCorrect: {
        type: Boolean,
        required: true
      },
      explanation: {
        type: String,
        required: true
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

module.exports = mongoose.model('AptitudeResult', aptitudeResultSchema);
