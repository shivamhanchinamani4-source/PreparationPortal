const mongoose = require('mongoose');
const InterviewQuestion = require('../models/InterviewQuestion');
const InterviewProgress = require('../models/InterviewProgress');

const ALLOWED_SECTIONS = InterviewQuestion.INTERVIEW_SECTIONS || [
  'Technical Interview Questions',
  'Real-World Use Case Questions',
  'Classic Interview Archive'
];

const TECHNICAL_SUBJECTS = InterviewQuestion.TECHNICAL_SUBJECTS || [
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

const USE_CASE_CATEGORIES = InterviewQuestion.USE_CASE_CATEGORIES || [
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

const ALLOWED_QUESTION_TYPES = InterviewQuestion.QUESTION_TYPES || ['direct', 'use_case', 'archive'];
const ALLOWED_DIFFICULTIES = InterviewQuestion.DIFFICULTY_LEVELS || ['Easy', 'Medium', 'Hard'];

const isDatabaseConnected = () => mongoose.connection.readyState === 1;

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const dbUnavailableResponse = (res) =>
  res.status(503).json({
    success: false,
    message: 'Database service is currently unavailable. Please verify MongoDB connection.'
  });

/**
 * Validate interview questionId format (supports both UC-001 and archive IDs like hr_001)
 */
const isValidQuestionId = (id) =>
  typeof id === 'string' && /^[a-zA-Z0-9_-]{2,64}$/.test(id.trim());

/**
 * Shared helper to toggle an item inside an InterviewProgress array field
 */
const toggleProgressField = async (req, res, fieldName, actionLabel) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const rawId = req.body && req.body.questionId;
    if (!isValidQuestionId(rawId)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid questionId (2-64 alphanumeric, hyphen, or underscore characters)'
      });
    }

    const questionId = rawId.trim();

    let progress = await InterviewProgress.findOne({ student: req.user._id });
    if (!progress) {
      progress = new InterviewProgress({
        student: req.user._id,
        completedQuestions: [],
        bookmarks: []
      });
    }

    const list = progress[fieldName] || [];
    const existingIndex = list.indexOf(questionId);
    let active;

    if (existingIndex > -1) {
      list.splice(existingIndex, 1);
      active = false;
    } else {
      list.push(questionId);
      active = true;
    }

    progress[fieldName] = list;
    progress.updatedAt = new Date();
    await progress.save();

    return res.status(200).json({
      success: true,
      message: active
        ? `Question marked as ${actionLabel}`
        : `Question removed from ${actionLabel}`,
      data: {
        questionId,
        active,
        completedQuestions: progress.completedQuestions,
        bookmarks: progress.bookmarks
      }
    });
  } catch (error) {
    console.error(`Error updating interview ${fieldName}:`, error.message);
    return res.status(500).json({
      success: false,
      message: `Server error while updating ${actionLabel} status`
    });
  }
};

/**
 * @desc    Get interview questions metadata (sections, categories, difficulty counts)
 * @route   GET /api/interview/meta
 * @access  Public
 */
const getMeta = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const [totalQuestions, bySection, byCategory, byDifficulty, byQuestionType] = await Promise.all([
      InterviewQuestion.countDocuments(),
      InterviewQuestion.aggregate([
        { $group: { _id: '$section', count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      InterviewQuestion.aggregate([
        {
          $group: {
            _id: { section: '$section', category: '$category' },
            count: { $sum: 1 },
            directCount: { $sum: { $cond: [{ $eq: ['$questionType', 'direct'] }, 1, 0] } },
            useCaseCount: { $sum: { $cond: [{ $eq: ['$questionType', 'use_case'] }, 1, 0] } }
          }
        },
        { $sort: { '_id.category': 1 } }
      ]),
      InterviewQuestion.aggregate([
        { $group: { _id: '$difficulty', count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      InterviewQuestion.aggregate([
        { $group: { _id: { section: '$section', questionType: '$questionType' }, count: { $sum: 1 } } },
        { $sort: { '_id.section': 1, '_id.questionType': 1 } }
      ])
    ]);

    const sections = {};
    bySection.forEach((s) => {
      if (s._id) sections[s._id] = s.count;
    });

    const categories = {};
    byCategory.forEach((c) => {
      if (c._id && c._id.category) {
        const key = c._id.section ? `${c._id.section}::${c._id.category}` : c._id.category;
        // Preserve un-prefixed key for backward compatibility while exposing section-scoped stats too
        if (!categories[c._id.category]) {
          categories[c._id.category] = {
            section: c._id.section,
            count: c.count,
            directCount: c.directCount,
            useCaseCount: c.useCaseCount
          };
        }
        categories[key] = {
          section: c._id.section,
          category: c._id.category,
          count: c.count,
          directCount: c.directCount,
          useCaseCount: c.useCaseCount
        };
      }
    });

    const difficulties = {};
    byDifficulty.forEach((d) => {
      if (d._id) difficulties[d._id] = d.count;
    });

    const questionTypes = {};
    byQuestionType.forEach((q) => {
      const qt = q._id && q._id.questionType;
      const sec = q._id && q._id.section;
      if (!qt) return;
      questionTypes[qt] = (questionTypes[qt] || 0) + q.count;
      if (sec) {
        questionTypes[`${sec}::${qt}`] = q.count;
      }
    });

    return res.status(200).json({
      success: true,
      data: {
        totalQuestions,
        sections,
        categories,
        difficulties,
        questionTypes,
        technicalSubjects: TECHNICAL_SUBJECTS,
        useCaseCategories: USE_CASE_CATEGORIES,
        supportedDifficulties: ALLOWED_DIFFICULTIES
      }
    });
  } catch (error) {
    console.error('Error fetching interview metadata:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving interview metadata'
    });
  }
};

/**
 * @desc    Fetch paginated, filtered, and searchable interview questions
 * @route   GET /api/interview/questions
 * @access  Public
 */
const getQuestions = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const { section, category, topic, questionType, difficulty, search, questionIds } = req.query;
    const filter = {};

    if (section && section !== 'all') {
      if (!ALLOWED_SECTIONS.includes(section)) {
        return res.status(400).json({
          success: false,
          message: `Invalid section. Allowed sections: ${ALLOWED_SECTIONS.join(', ')}`
        });
      }
      filter.section = section;
    }

    if (category && category !== 'all') {
      const cleanCategory = String(category).trim();
      if (cleanCategory.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Category filter is too long'
        });
      }
      if (section === 'Real-World Use Case Questions' && !USE_CASE_CATEGORIES.includes(cleanCategory)) {
        return res.status(400).json({
          success: false,
          message: `Invalid use-case category. Allowed: ${USE_CASE_CATEGORIES.join(', ')}`
        });
      }
      if (section === 'Technical Interview Questions' && !TECHNICAL_SUBJECTS.includes(cleanCategory)) {
        return res.status(400).json({
          success: false,
          message: `Invalid technical subject. Allowed: ${TECHNICAL_SUBJECTS.join(', ')}`
        });
      }
      filter.category = cleanCategory;
    }

    if (topic && topic !== 'all') {
      const cleanTopic = String(topic).trim();
      if (cleanTopic.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Topic filter is too long'
        });
      }
      filter.topic = cleanTopic;
    }

    if (questionType && questionType !== 'all') {
      const cleanType = String(questionType).trim();
      if (!ALLOWED_QUESTION_TYPES.includes(cleanType)) {
        return res.status(400).json({
          success: false,
          message: `Invalid questionType. Allowed: ${ALLOWED_QUESTION_TYPES.join(', ')}`
        });
      }
      filter.questionType = cleanType;
    }

    if (difficulty && difficulty !== 'all') {
      if (!ALLOWED_DIFFICULTIES.includes(difficulty)) {
        return res.status(400).json({
          success: false,
          message: `Invalid difficulty. Allowed: ${ALLOWED_DIFFICULTIES.join(', ')}`
        });
      }
      filter.difficulty = difficulty;
    }

    if (questionIds !== undefined && String(questionIds).trim() !== '') {
      const idList = String(questionIds)
        .split(',')
        .map((id) => id.trim())
        .filter((id) => isValidQuestionId(id))
        .slice(0, 600);
      filter.questionId = { $in: idList };
    }

    if (search !== undefined && String(search).trim() !== '') {
      const cleanSearch = String(search).trim();
      if (cleanSearch.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Search query cannot exceed 100 characters'
        });
      }
      const regex = new RegExp(escapeRegex(cleanSearch), 'i');
      filter.$or = [
        { title: regex },
        { question: regex },
        { scenario: regex },
        { problemStatement: regex },
        { sampleAnswer: regex },
        { realWorldExample: regex },
        { topic: regex },
        { category: regex },
        { technicalConcepts: regex },
        { importantPoints: regex },
        { questionId: regex }
      ];
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
    const skip = (page - 1) * limit;

    const [total, questions] = await Promise.all([
      InterviewQuestion.countDocuments(filter),
      InterviewQuestion.find(filter)
        .select('-__v')
        .sort({ questionId: 1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .lean()
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return res.status(200).json({
      success: true,
      count: questions.length,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      },
      data: questions
    });
  } catch (error) {
    console.error('Error fetching interview questions:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving interview questions'
    });
  }
};

/**
 * @desc    Get authenticated student's interview progress (completed & bookmarked IDs)
 * @route   GET /api/interview/progress
 * @access  Private (JWT Required)
 */
const getProgress = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const progress = await InterviewProgress.findOne({ student: req.user._id }).lean();

    const completedQuestions = progress ? progress.completedQuestions : [];
    const bookmarks = progress ? progress.bookmarks : [];

    return res.status(200).json({
      success: true,
      data: {
        completedQuestions,
        bookmarks,
        completedCount: completedQuestions.length,
        bookmarkCount: bookmarks.length,
        updatedAt: progress ? progress.updatedAt : null
      }
    });
  } catch (error) {
    console.error('Error fetching interview progress:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving interview progress'
    });
  }
};

/**
 * @desc    Toggle bookmark for an interview question for authenticated student
 * @route   POST /api/interview/progress/bookmark
 * @access  Private (JWT Required)
 */
const toggleBookmark = (req, res) =>
  toggleProgressField(req, res, 'bookmarks', 'bookmarked');

/**
 * @desc    Toggle completed status for an interview question for authenticated student
 * @route   POST /api/interview/progress/complete
 * @access  Private (JWT Required)
 */
const toggleComplete = (req, res) =>
  toggleProgressField(req, res, 'completedQuestions', 'completed');

/**
 * @desc    Idempotently merge client bookmarks & completed IDs into student MongoDB progress
 * @route   POST /api/interview/progress/sync
 * @access  Private (JWT Required)
 */
const syncProgress = async (req, res) => {
  if (!isDatabaseConnected()) return dbUnavailableResponse(res);

  try {
    const incomingBookmarks = Array.isArray(req.body?.bookmarks)
      ? req.body.bookmarks.filter((id) => isValidQuestionId(id)).map((id) => id.trim()).slice(0, 600)
      : [];
    const incomingCompleted = Array.isArray(req.body?.completedQuestions)
      ? req.body.completedQuestions.filter((id) => isValidQuestionId(id)).map((id) => id.trim()).slice(0, 600)
      : [];

    let progress = await InterviewProgress.findOne({ student: req.user._id });
    if (!progress) {
      progress = new InterviewProgress({
        student: req.user._id,
        completedQuestions: incomingCompleted,
        bookmarks: incomingBookmarks
      });
    } else {
      progress.bookmarks = [...new Set([...(progress.bookmarks || []), ...incomingBookmarks])];
      progress.completedQuestions = [
        ...new Set([...(progress.completedQuestions || []), ...incomingCompleted])
      ];
    }

    progress.updatedAt = new Date();
    await progress.save();

    return res.status(200).json({
      success: true,
      data: {
        completedQuestions: progress.completedQuestions,
        bookmarks: progress.bookmarks,
        completedCount: progress.completedQuestions.length,
        bookmarkCount: progress.bookmarks.length,
        updatedAt: progress.updatedAt
      }
    });
  } catch (error) {
    console.error('Error syncing interview progress:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while syncing interview progress'
    });
  }
};

module.exports = {
  getMeta,
  getQuestions,
  getProgress,
  toggleBookmark,
  toggleComplete,
  syncProgress
};
