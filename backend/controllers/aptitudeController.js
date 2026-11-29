const mongoose = require('mongoose');
const AptitudeQuestion = require('../models/AptitudeQuestion');
const AptitudeResult = require('../models/AptitudeResult');

const ALLOWED_CATEGORIES = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

/**
 * Helper to check MongoDB connection status
 */
const isDatabaseConnected = () => {
  return mongoose.connection.readyState === 1;
};

/**
 * @desc    Fetch aptitude questions by category and difficulty
 * @route   GET /api/aptitude/questions
 * @access  Public
 * @note    CRITICAL: Never exposes answer or explanation before test submission
 */
const getQuestions = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { category, difficulty, limit = 10 } = req.query;
    const filter = {};

    // Validate and apply category filter
    if (category) {
      if (!ALLOWED_CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `Invalid category. Allowed categories are: ${ALLOWED_CATEGORIES.join(', ')}`
        });
      }
      filter.category = category;
    }

    // Validate and apply difficulty filter
    if (difficulty) {
      const allowedDifficulties = ['Easy', 'Medium', 'Hard'];
      if (!allowedDifficulties.includes(difficulty)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid difficulty. Must be Easy, Medium, or Hard'
        });
      }
      filter.difficulty = difficulty;
    }

    const maxLimit = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);

    // Explicitly exclude correct answer and explanation to ensure test integrity
    const questions = await AptitudeQuestion.find(filter)
      .select('-answer -explanation -__v')
      .limit(maxLimit)
      .lean();

    return res.status(200).json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (error) {
    console.error('Error fetching aptitude questions:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching questions'
    });
  }
};

/**
 * @desc    Submit student answers, evaluate score on server, save result, and return answers/explanations
 * @route   POST /api/aptitude/submit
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
    const { category, answers } = req.body;

    // Validate category
    if (!category || !ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: `Please specify a valid category. Allowed: ${ALLOWED_CATEGORIES.join(', ')}`
      });
    }

    // Validate answers array
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a non-empty answers array'
      });
    }

    // Extract and validate question IDs (checking for valid format and duplicates)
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

    // Fetch questions from DB with correct answers and explanations for server-side evaluation
    const dbQuestions = await AptitudeQuestion.find({ _id: { $in: questionIds } })
      .select('+answer +explanation')
      .lean();

    // Verify all requested question IDs exist in database
    if (dbQuestions.length !== seenQuestionIds.size) {
      const foundIds = new Set(dbQuestions.map(q => q._id.toString()));
      const missingIds = [...seenQuestionIds].filter(id => !foundIds.has(id));
      return res.status(404).json({
        success: false,
        message: `One or more question IDs do not exist in database: ${missingIds.join(', ')}`
      });
    }

    // Map DB questions by ID for O(1) lookup
    const questionMap = new Map();
    dbQuestions.forEach((q) => {
      questionMap.set(q._id.toString(), q);
    });

    let score = 0;
    let attempted = 0;
    const details = [];

    // Evaluate answers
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
    const testResult = await AptitudeResult.create({
      student: req.user._id,
      category,
      totalQuestions,
      attempted,
      score,
      incorrect,
      accuracy,
      details
    });

    // Return detailed evaluation with correct answers and explanations revealed after submission
    return res.status(200).json({
      success: true,
      message: 'Test submitted and evaluated successfully',
      result: {
        id: testResult._id,
        category: testResult.category,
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
    console.error('Error submitting aptitude test:', error.message);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while evaluating test'
    });
  }
};

/**
 * @desc    Get student's past aptitude test results
 * @route   GET /api/aptitude/history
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
    const history = await AptitudeResult.find({ student: req.user._id })
      .select('-details') // Exclude full question details for lighter summary list
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    console.error('Error fetching test history:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving test history'
    });
  }
};

module.exports = {
  getQuestions,
  submitTest,
  getHistory
};
