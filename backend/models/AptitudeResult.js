const mongoose = require('mongoose');

const SUPPORTED_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability',
  'Mixed / All Topics',
  'Advanced Aptitude'
];

const SUPPORTED_MODES = ['timed', 'practice', 'random', 'advanced'];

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
  mode: {
    type: String,
    enum: SUPPORTED_MODES,
    default: 'timed'
  },
  topic: {
    type: String,
    trim: true,
    default: null
  },
  subtopic: {
    type: String,
    trim: true,
    default: null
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
  totalMarks: {
    type: Number,
    default: null,
    min: 0
  },
  earnedMarks: {
    type: Number,
    default: null,
    min: 0
  },
  timeTakenSeconds: {
    type: Number,
    default: null,
    min: 0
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
      marks: {
        type: Number,
        default: 1
      },
      earnedMarks: {
        type: Number,
        default: 0
      },
      subtopic: {
        type: String,
        default: null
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

aptitudeResultSchema.statics.SUPPORTED_CATEGORIES = SUPPORTED_CATEGORIES;
aptitudeResultSchema.statics.SUPPORTED_MODES = SUPPORTED_MODES;

module.exports = mongoose.model('AptitudeResult', aptitudeResultSchema);
