const mongoose = require('mongoose');

const INTERVIEW_SECTIONS = [
  'Technical Interview Questions',
  'Real-World Use Case Questions',
  'Classic Interview Archive'
];

const TECHNICAL_SUBJECTS = [
  'C Programming',
  'C++',
  'Java',
  'Python',
  'Object-Oriented Programming',
  'Data Structures and Algorithms',
  'DBMS',
  'SQL',
  'Operating Systems',
  'Computer Networks',
  'Software Engineering',
  'HTML, CSS and JavaScript'
];

const USE_CASE_CATEGORIES = [
  'Problem-Solving Scenarios',
  'Software Development Scenarios',
  'Database and SQL Scenarios',
  'Operating System Scenarios',
  'Computer Networks Scenarios',
  'Java and Python Scenarios',
  'Data Structures and Algorithms Scenarios',
  'Debugging and Error Handling',
  'Teamwork and Project Management',
  'HR and Situational Interview Questions'
];

const QUESTION_TYPES = ['direct', 'use_case', 'archive'];

const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Hard'];

const interviewQuestionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: [true, 'Unique questionId is required'],
    unique: true,
    trim: true
  },
  section: {
    type: String,
    required: [true, 'Interview section is required'],
    enum: {
      values: INTERVIEW_SECTIONS,
      message: '{VALUE} is not a supported interview section'
    },
    default: 'Real-World Use Case Questions',
    index: true
  },
  category: {
    type: String,
    required: [true, 'Interview category is required'],
    trim: true,
    index: true,
    validate: {
      validator: function(val) {
        if (this.section === 'Real-World Use Case Questions') {
          return USE_CASE_CATEGORIES.includes(val);
        }
        if (this.section === 'Technical Interview Questions') {
          return TECHNICAL_SUBJECTS.includes(val);
        }
        return typeof val === 'string' && val.trim().length > 0;
      },
      message: '{VALUE} is not a valid category for the selected interview section'
    }
  },
  topic: {
    type: String,
    trim: true,
    default: ''
  },
  questionType: {
    type: String,
    enum: {
      values: QUESTION_TYPES,
      message: '{VALUE} is not a valid questionType'
    },
    default: 'use_case',
    index: true
  },
  title: {
    type: String,
    required: [true, 'Question title is required'],
    trim: true,
    maxlength: [250, 'Title cannot exceed 250 characters']
  },
  question: {
    type: String,
    trim: true,
    default: ''
  },
  scenario: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: function(val) {
        if (this.questionType === 'use_case') {
          return typeof val === 'string' && val.trim().length > 0;
        }
        return true;
      },
      message: 'Real-world scenario description is required for use-case questions'
    }
  },
  problemStatement: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: function(val) {
        if (this.questionType === 'use_case') {
          return typeof val === 'string' && val.trim().length > 0;
        }
        return true;
      },
      message: 'Problem statement is required for use-case questions'
    }
  },
  interviewerExpects: {
    type: String,
    trim: true,
    default: '',
    validate: {
      validator: function(val) {
        if (this.questionType === 'use_case') {
          return typeof val === 'string' && val.trim().length > 0;
        }
        return true;
      },
      message: 'Interviewer expectations field is required for use-case questions'
    }
  },
  suggestedApproach: {
    type: [String],
    default: [],
    validate: {
      validator: function(steps) {
        if (this.questionType === 'use_case') {
          return Array.isArray(steps) && steps.length > 0;
        }
        return Array.isArray(steps);
      },
      message: 'Suggested approach must contain at least one step for use-case questions'
    }
  },
  sampleAnswer: {
    type: String,
    required: [true, 'Sample answer is required'],
    trim: true
  },
  realWorldExample: {
    type: String,
    trim: true,
    default: ''
  },
  importantPoints: {
    type: [String],
    default: []
  },
  technicalConcepts: {
    type: [String],
    default: []
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: {
      values: DIFFICULTY_LEVELS,
      message: '{VALUE} is not a valid difficulty level'
    },
    default: 'Medium',
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound indexes for category, question type, and difficulty queries
interviewQuestionSchema.index({ section: 1, category: 1, difficulty: 1 });
interviewQuestionSchema.index({ section: 1, category: 1, questionType: 1, difficulty: 1 });

// Text index for keyword search across scenario details and concepts
interviewQuestionSchema.index({
  title: 'text',
  scenario: 'text',
  problemStatement: 'text',
  technicalConcepts: 'text',
  category: 'text'
});

interviewQuestionSchema.statics.INTERVIEW_SECTIONS = INTERVIEW_SECTIONS;
interviewQuestionSchema.statics.TECHNICAL_SUBJECTS = TECHNICAL_SUBJECTS;
interviewQuestionSchema.statics.USE_CASE_CATEGORIES = USE_CASE_CATEGORIES;
interviewQuestionSchema.statics.QUESTION_TYPES = QUESTION_TYPES;
interviewQuestionSchema.statics.DIFFICULTY_LEVELS = DIFFICULTY_LEVELS;

module.exports = mongoose.model('InterviewQuestion', interviewQuestionSchema);
