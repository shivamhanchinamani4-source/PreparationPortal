const mongoose = require('mongoose');

const technicalResultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  branch: {
    type: String,
    required: [true, 'Please specify engineering branch'],
    index: true
  },
  subject: {
    type: String,
    default: 'General Technical',
    trim: true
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
        ref: 'TechnicalQuestion',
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

module.exports = mongoose.model('TechnicalResult', technicalResultSchema);
