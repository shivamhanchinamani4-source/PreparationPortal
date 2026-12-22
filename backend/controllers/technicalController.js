const mongoose = require('mongoose');
const TechnicalQuestion = require('../models/TechnicalQuestion');
const TechnicalResult = require('../models/TechnicalResult');
const User = require('../models/User');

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

/**
 * Helper to check MongoDB connection status
 */
const isDatabaseConnected = () => {
  return mongoose.connection.readyState === 1;
};

/**
 * @desc    Fetch technical questions matching student's branch with subject/difficulty filters
 * @route   GET /api/technical/questions
 * @access  Private (JWT Required)
 * @note    Answers and explanations are strictly hidden prior to test submission
 */
const getQuestions = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    // 1. Automatically identify branch strictly from the authenticated student profile
    const branch = req.user.branch;

    if (!branch) {
      return res.status(400).json({
        success: false,
        message: 'No engineering branch configured. Please set your engineering branch in your student profile first.'
      });
    }

    // 2. Security guard: prevent accessing questions from another branch via query parameter
    if (req.query.branch && req.query.branch !== branch) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You are registered under branch '${branch}' and cannot access questions for branch '${req.query.branch}'.`
      });
    }

    const filter = { branch };

    // Filter by subject if specified
    if (req.query.subject) {
      filter.subject = req.query.subject.trim();
    }

    // Filter by difficulty if specified
    if (req.query.difficulty) {
      const allowed = ['Easy', 'Medium', 'Hard'];
      if (!allowed.includes(req.query.difficulty)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid difficulty level. Allowed: Easy, Medium, Hard'
        });
      }
      filter.difficulty = req.query.difficulty;
    }

    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);

    // CRITICAL: Strictly exclude correct answer and explanation before submission
    const questions = await TechnicalQuestion.find(filter)
      .select('-answer -explanation -__v')
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      branch,
      count: questions.length,
      data: questions
    });
  } catch (error) {
    console.error('Error fetching technical questions:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving technical questions'
    });
  }
};

/**
 * @desc    Get list of subjects available for a given branch
 * @route   GET /api/technical/subjects
 * @access  Private (JWT Required)
 */
const getSubjects = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const branch = req.user.branch;

    if (!branch) {
      return res.status(400).json({
        success: false,
        message: 'No engineering branch configured. Please set your engineering branch in your student profile first.'
      });
    }

    if (req.query.branch && req.query.branch !== branch) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You are registered under branch '${branch}' and cannot view subjects for branch '${req.query.branch}'.`
      });
    }

    const subjects = await TechnicalQuestion.distinct('subject', { branch });

    return res.status(200).json({
      success: true,
      branch,
      count: subjects.length,
      subjects
    });
  } catch (error) {
    console.error('Error fetching technical subjects:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching technical subjects'
    });
  }
};

/**
 * @desc    Submit technical test answers, evaluate on server, save result, and return review
 * @route   POST /api/technical/submit
 * @access  Private (JWT Required)
 */
const submitTest = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { answers, subject } = req.body;
    const branch = req.user.branch;

    if (!branch) {
      return res.status(400).json({
        success: false,
        message: 'No engineering branch configured. Please set your engineering branch in your student profile first.'
      });
    }

    if (req.body.branch && req.body.branch !== branch) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You can only submit tests for your registered branch '${branch}'.`
      });
    }

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a non-empty answers array'
      });
    }

    // Validate question IDs and reject duplicates
    const questionIds = [];
    const seenQuestionIds = new Set();

    for (const ans of answers) {
      if (!ans.questionId || !mongoose.Types.ObjectId.isValid(ans.questionId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid questionId format in answers: ${ans.questionId}`
        });
      }
      const idStr = ans.questionId.toString();
      if (seenQuestionIds.has(idStr)) {
        return res.status(400).json({
          success: false,
          message: `Duplicate questionId detected in submission: ${idStr}. Each question may only be answered once.`
        });
      }
      seenQuestionIds.add(idStr);
      questionIds.push(ans.questionId);
    }

    // Fetch questions from database with true answers and explanations for evaluation
    const dbQuestions = await TechnicalQuestion.find({ _id: { $in: questionIds } })
      .select('+answer +explanation')
      .lean();

    // Verify all requested question IDs exist in DB
    if (dbQuestions.length !== seenQuestionIds.size) {
      const foundIds = new Set(dbQuestions.map(q => q._id.toString()));
      const missingIds = [...seenQuestionIds].filter(id => !foundIds.has(id));
      return res.status(404).json({
        success: false,
        message: `One or more question IDs do not exist in database: ${missingIds.join(', ')}`
      });
    }

    // Map questions by ID for fast evaluation
    const questionMap = new Map();
    dbQuestions.forEach((q) => {
      questionMap.set(q._id.toString(), q);
    });

    let score = 0;
    let attempted = 0;
    const details = [];

    // Evaluate each answer
    for (const ans of answers) {
      const q = questionMap.get(ans.questionId.toString());
      if (!q) continue;

      const isAttempted = typeof ans.selectedOption === 'number' && ans.selectedOption >= 0 && ans.selectedOption <= 3;
      if (isAttempted) {
        attempted += 1;
      }

      const isCorrect = isAttempted && ans.selectedOption === q.answer;
      if (isCorrect) {
        score += 1;
      }

      details.push({
        questionId: q._id,
        question: q.question,
        options: q.options,
        selectedOption: isAttempted ? ans.selectedOption : null,
        correctAnswer: q.answer,
        isCorrect,
        explanation: q.explanation
      });
    }

    const totalQuestions = details.length;
    const incorrect = attempted - score;
    const accuracy = attempted > 0 ? Math.round((score / attempted) * 100) : 0;

    // Save test result in MongoDB
    const testResult = await TechnicalResult.create({
      student: req.user._id,
      branch,
      subject: subject || (dbQuestions[0] ? dbQuestions[0].subject : 'General Technical'),
      totalQuestions,
      attempted,
      score,
      incorrect,
      accuracy,
      details
    });

    return res.status(200).json({
      success: true,
      message: 'Technical test evaluated and saved successfully',
      result: {
        id: testResult._id,
        branch: testResult.branch,
        subject: testResult.subject,
        totalQuestions: testResult.totalQuestions,
        attempted: testResult.attempted,
        score: testResult.score,
        incorrect: testResult.incorrect,
        accuracy: testResult.accuracy,
        submittedAt: testResult.createdAt,
        details: testResult.details
      }
    });
  } catch (error) {
    console.error('Error submitting technical test:', error?.name || 'UnexpectedError');
    return res.status(500).json({
      success: false,
      message: 'Server error while evaluating technical test'
    });
  }
};

/**
 * @desc    Get student's own past technical test results
 * @route   GET /api/technical/history
 * @access  Private (JWT Required)
 */
const getHistory = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    // Strictly retrieve results for the authenticated student
    const history = await TechnicalResult.find({ student: req.user._id })
      .select('-details')
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    console.error('Error fetching technical history:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving technical test history'
    });
  }
};

module.exports = {
  getQuestions,
  getSubjects,
  submitTest,
  getHistory
};
