const mongoose = require('mongoose');
const AptitudeQuestion = require('../models/AptitudeQuestion');
const AptitudeResult = require('../models/AptitudeResult');

const ALLOWED_CATEGORIES = AptitudeQuestion.SUPPORTED_CATEGORIES || [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Data Interpretation',
  'Analytical Ability'
];

const ALLOWED_SUBMISSION_CATEGORIES = AptitudeResult.SUPPORTED_CATEGORIES || [
  ...ALLOWED_CATEGORIES,
  'Mixed / All Topics',
  'Advanced Aptitude'
];

const ALLOWED_DIFFICULTIES = AptitudeQuestion.SUPPORTED_DIFFICULTIES || [
  'Easy',
  'Medium',
  'Hard',
  'Advanced'
];

const ALLOWED_MODES = ['standard', 'practice', 'random', 'advanced', 'timed'];

const isDatabaseConnected = () => mongoose.connection.readyState === 1;

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const dbUnavailableResponse = (res) =>
  res.status(503).json({
    success: false,
    message: 'Database service is currently unavailable. Please verify MongoDB connection.'
  });

/**
 * Build MongoDB query filter from request parameters with validation
 */
const buildQuestionFilter = (query) => {
  const { category, topic, subtopic, difficulty, search, mode } = query;
  const filter = {};
  const andConditions = [];

  if (category && category !== 'all') {
    if (!ALLOWED_CATEGORIES.includes(category)) {
      return {
        error: `Invalid category. Allowed categories are: ${ALLOWED_CATEGORIES.join(', ')}`
      };
    }
    filter.category = category;
  }

  if (topic && topic !== 'all') {
    const cleanTopic = String(topic).trim();
    if (cleanTopic.length > 100) {
      return { error: 'Topic parameter is too long' };
    }
    // Match either broad topic field or legacy category field
    andConditions.push({
      $or: [{ topic: cleanTopic }, { category: cleanTopic }]
    });
  }

  if (subtopic && subtopic !== 'all') {
    const cleanSubtopic = String(subtopic).trim();
    if (cleanSubtopic.length > 100) {
      return { error: 'Subtopic parameter is too long' };
    }
    // Match either new subtopic field or legacy topic field (used as subtopic in v1)
    andConditions.push({
      $or: [{ subtopic: cleanSubtopic }, { topic: cleanSubtopic }]
    });
  }

  if (difficulty && difficulty !== 'all') {
    if (!ALLOWED_DIFFICULTIES.includes(difficulty)) {
      return {
        error: `Invalid difficulty. Allowed difficulties are: ${ALLOWED_DIFFICULTIES.join(', ')}`
      };
    }
    filter.difficulty = difficulty;
  } else if (mode === 'advanced') {
    filter.difficulty = { $in: ['Hard', 'Advanced'] };
  }

  if (search !== undefined && String(search).trim() !== '') {
    const cleanSearch = String(search).trim();
    if (cleanSearch.length > 100) {
      return { error: 'Search query cannot exceed 100 characters' };
    }
    const regex = new RegExp(escapeRegex(cleanSearch), 'i');
    andConditions.push({
      $or: [
        { question: regex },
        { topic: regex },
        { subtopic: regex },
        { category: regex },
        { questionId: regex }
      ]
    });
  }

  if (andConditions.length > 0) {
    filter.$and = andConditions;
  }

  return { filter };
};

/**
 * @desc    Get aptitude question bank metadata (totals, topics, subtopics, difficulties)
 * @route   GET /api/aptitude/meta
 * @access  Public
 */
const getMeta = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const [totalQuestions, byCategory, byDifficulty, byTopicSubtopic] = await Promise.all([
      AptitudeQuestion.countDocuments(),
      AptitudeQuestion.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      AptitudeQuestion.aggregate([
        { $group: { _id: '$difficulty', count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      AptitudeQuestion.aggregate([
        {
          $group: {
            _id: {
              category: '$category',
              topic: { $ifNull: ['$topic', '$category'] },
              subtopic: { $ifNull: ['$subtopic', '$topic'] }
            },
            count: { $sum: 1 }
          }
        },
        { $sort: { '_id.topic': 1, '_id.subtopic': 1 } }
      ])
    ]);

    const categories = {};
    byCategory.forEach((item) => {
      if (item._id) categories[item._id] = item.count;
    });

    const difficulties = {};
    byDifficulty.forEach((item) => {
      if (item._id) difficulties[item._id] = item.count;
    });

    const subtopicsByTopic = {};
    byTopicSubtopic.forEach((item) => {
      const topicName = item._id.topic || item._id.category;
      const subName = item._id.subtopic;
      if (!topicName) return;
      if (!subtopicsByTopic[topicName]) {
        subtopicsByTopic[topicName] = {};
      }
      if (subName) {
        subtopicsByTopic[topicName][subName] = (subtopicsByTopic[topicName][subName] || 0) + item.count;
      }
    });

    return res.status(200).json({
      success: true,
      data: {
        totalQuestions,
        categories,
        difficulties,
        subtopicsByTopic,
        supportedCategories: ALLOWED_CATEGORIES,
        supportedDifficulties: ALLOWED_DIFFICULTIES
      }
    });
  } catch (error) {
    console.error('Error fetching aptitude metadata:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving aptitude metadata'
    });
  }
};

/**
 * @desc    Fetch aptitude questions with filtering, keyword search, modes, and pagination
 * @route   GET /api/aptitude/questions
 * @access  Public
 * @note    CRITICAL: Never exposes answer or explanation before submission
 */
const getQuestions = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const mode = req.query.mode ? String(req.query.mode).trim().toLowerCase() : 'standard';
    if (!ALLOWED_MODES.includes(mode)) {
      return res.status(400).json({
        success: false,
        message: `Invalid mode. Allowed modes: ${ALLOWED_MODES.join(', ')}`
      });
    }

    const { filter, error } = buildQuestionFilter({ ...req.query, mode });
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
    const skip = (page - 1) * limit;

    let questions;
    let total;

    if (mode === 'random') {
      total = await AptitudeQuestion.countDocuments(filter);
      const sampleSize = Math.min(limit, total);
      questions = sampleSize > 0
        ? await AptitudeQuestion.aggregate([
            { $match: filter },
            { $sample: { size: sampleSize } },
            { $project: { answer: 0, explanation: 0, __v: 0 } }
          ])
        : [];
    } else {
      [total, questions] = await Promise.all([
        AptitudeQuestion.countDocuments(filter),
        AptitudeQuestion.find(filter)
          .select('-answer -explanation -__v')
          .sort({ questionId: 1, _id: 1 })
          .skip(skip)
          .limit(limit)
          .lean()
      ]);
    }

    const totalPages = Math.ceil(total / limit) || 1;

    return res.status(200).json({
      success: true,
      count: questions.length,
      pagination: {
        total,
        page: mode === 'random' ? 1 : page,
        limit,
        totalPages: mode === 'random' ? 1 : totalPages,
        hasNextPage: mode === 'random' ? false : page < totalPages,
        hasPrevPage: mode === 'random' ? false : page > 1
      },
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
 * @desc    Check a single aptitude question answer in practice/random mode and reveal explanation
 * @route   POST /api/aptitude/check-answer
 * @access  Private (JWT Required)
 */
const checkAnswer = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const { questionId, selectedOption } = req.body;

    if (!questionId) {
      return res.status(400).json({
        success: false,
        message: 'questionId is required'
      });
    }

    if (typeof selectedOption !== 'number' || !Number.isInteger(selectedOption) || selectedOption < 0 || selectedOption > 3) {
      return res.status(400).json({
        success: false,
        message: 'selectedOption must be an integer between 0 and 3'
      });
    }

    const queryFilter = mongoose.Types.ObjectId.isValid(questionId)
      ? { _id: questionId }
      : { questionId: String(questionId).trim() };

    const question = await AptitudeQuestion.findOne(queryFilter)
      .select('+answer +explanation')
      .lean();

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    const isCorrect = selectedOption === question.answer;
    const marks = question.marks || 1;

    return res.status(200).json({
      success: true,
      data: {
        questionId: question._id,
        code: question.questionId || null,
        selectedOption,
        correctAnswer: question.answer,
        isCorrect,
        marks,
        earnedMarks: isCorrect ? marks : 0,
        explanation: question.explanation
      }
    });
  } catch (error) {
    console.error('Error checking aptitude answer:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while verifying answer'
    });
  }
};

/**
 * @desc    Submit student answers, evaluate score & marks on server, save result, and return answers/explanations
 * @route   POST /api/aptitude/submit
 * @access  Private (JWT Required)
 */
const submitTest = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const { category, answers, mode, topic, subtopic, timeTakenSeconds } = req.body;

    if (!category || !ALLOWED_SUBMISSION_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: `Please specify a valid category. Allowed: ${ALLOWED_SUBMISSION_CATEGORIES.join(', ')}`
      });
    }

    const resolvedMode = mode ? String(mode).trim().toLowerCase() : 'timed';
    const allowedResultModes = AptitudeResult.SUPPORTED_MODES || ['timed', 'practice', 'random', 'advanced'];
    if (!allowedResultModes.includes(resolvedMode)) {
      return res.status(400).json({
        success: false,
        message: `Invalid submission mode. Allowed: ${allowedResultModes.join(', ')}`
      });
    }

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a non-empty answers array'
      });
    }

    if (answers.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Cannot submit more than 100 questions in a single assessment'
      });
    }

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

    const dbQuestions = await AptitudeQuestion.find({ _id: { $in: questionIds } })
      .select('+answer +explanation')
      .lean();

    if (dbQuestions.length !== seenQuestionIds.size) {
      const foundIds = new Set(dbQuestions.map((q) => q._id.toString()));
      const missingIds = [...seenQuestionIds].filter((id) => !foundIds.has(id));
      return res.status(404).json({
        success: false,
        message: `One or more question IDs do not exist in database: ${missingIds.join(', ')}`
      });
    }

    const questionMap = new Map();
    dbQuestions.forEach((q) => {
      questionMap.set(q._id.toString(), q);
    });

    let score = 0;
    let attempted = 0;
    let totalMarks = 0;
    let earnedMarks = 0;
    const details = [];

    for (const ans of answers) {
      const q = questionMap.get(ans.questionId.toString());
      if (!q) continue;

      const qMarks = typeof q.marks === 'number' && q.marks > 0 ? q.marks : 1;
      totalMarks += qMarks;

      const isAttempted =
        typeof ans.selectedOption === 'number' &&
        Number.isInteger(ans.selectedOption) &&
        ans.selectedOption >= 0 &&
        ans.selectedOption <= 3;

      if (isAttempted) {
        attempted += 1;
      }

      const isCorrect = isAttempted && ans.selectedOption === q.answer;
      const qEarned = isCorrect ? qMarks : 0;

      if (isCorrect) {
        score += 1;
        earnedMarks += qEarned;
      }

      details.push({
        questionId: q._id,
        question: q.question,
        options: q.options,
        selectedOption: isAttempted ? ans.selectedOption : null,
        correctAnswer: q.answer,
        isCorrect,
        marks: qMarks,
        earnedMarks: qEarned,
        subtopic: q.subtopic || q.topic || null,
        explanation: q.explanation
      });
    }

    const totalQuestions = details.length;
    const incorrect = attempted - score;
    const accuracy = attempted > 0 ? Math.round((score / attempted) * 100) : 0;
    const cleanTime =
      typeof timeTakenSeconds === 'number' && timeTakenSeconds >= 0
        ? Math.round(timeTakenSeconds)
        : null;

    const testResult = await AptitudeResult.create({
      student: req.user._id,
      category,
      mode: resolvedMode,
      topic: topic ? String(topic).trim() : null,
      subtopic: subtopic ? String(subtopic).trim() : null,
      totalQuestions,
      attempted,
      score,
      incorrect,
      accuracy,
      totalMarks,
      earnedMarks,
      timeTakenSeconds: cleanTime,
      details
    });

    return res.status(200).json({
      success: true,
      message: 'Test submitted and evaluated successfully',
      result: {
        id: testResult._id,
        category: testResult.category,
        mode: testResult.mode,
        topic: testResult.topic,
        subtopic: testResult.subtopic,
        totalQuestions: testResult.totalQuestions,
        attempted: testResult.attempted,
        score: testResult.score,
        incorrect: testResult.incorrect,
        accuracy: testResult.accuracy,
        totalMarks: testResult.totalMarks,
        earnedMarks: testResult.earnedMarks,
        timeTakenSeconds: testResult.timeTakenSeconds,
        submittedAt: testResult.createdAt,
        details: testResult.details
      }
    });
  } catch (error) {
    console.error('Error submitting aptitude test:', error?.name || 'UnexpectedError');
    return res.status(500).json({
      success: false,
      message: 'Server error while evaluating test'
    });
  }
};

/**
 * @desc    Get student's past aptitude test results with pagination
 * @route   GET /api/aptitude/history
 * @access  Private (JWT Required)
 */
const getHistory = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 50);
    const skip = (page - 1) * limit;

    const query = { student: req.user._id };

    const [total, history] = await Promise.all([
      AptitudeResult.countDocuments(query),
      AptitudeResult.find(query)
        .select('-details')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return res.status(200).json({
      success: true,
      count: history.length,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      },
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
  getMeta,
  getQuestions,
  checkAnswer,
  submitTest,
  getHistory
};
