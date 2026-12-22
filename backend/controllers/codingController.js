const mongoose = require('mongoose');
const CodingProblem = require('../models/CodingProblem');
const CodingSubmission = require('../models/CodingSubmission');
const judge0Service = require('../services/judge0Service');

const MAX_CODE_SIZE_BYTES = 64 * 1024; // 64 KB

/**
 * Helper to check MongoDB connection status
 */
const isDatabaseConnected = () => {
  return mongoose.connection.readyState === 1;
};

/**
 * Validates optional custom stdin payload type and byte-size cap (64 KB)
 */
const validateStdinPayload = (stdin) => {
  if (stdin === undefined || stdin === null) return null;
  if (typeof stdin !== 'string') {
    return 'Standard input (stdin) must be a string';
  }
  if (Buffer.byteLength(stdin, 'utf8') > judge0Service.MAX_STDIN_SIZE_BYTES) {
    return 'Standard input (stdin) exceeds maximum allowed size (64 KB)';
  }
  return null;
};

/**
 * @desc    Get all coding problems with optional filters
 * @route   GET /api/coding/problems
 * @access  Public
 */
const getProblems = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { difficulty, category, topic, language } = req.query;
    const filter = {};

    if (difficulty) {
      if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid difficulty filter. Allowed: Easy, Medium, Hard'
        });
      }
      filter.difficulty = difficulty;
    }

    if (category) {
      filter.category = category.trim();
    }

    if (topic) {
      filter.topic = topic.trim();
    }

    if (language) {
      const normalizedLang = language.toLowerCase().trim();
      if (!['c', 'cpp', 'java', 'python'].includes(normalizedLang)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid language filter. Allowed: c, cpp, java, python'
        });
      }
      filter.supportedLanguages = normalizedLang;
    }

    // Exclude hidden test cases and internal version fields
    const problems = await CodingProblem.find(filter)
      .select('-hiddenTestCases -__v')
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: problems.length,
      data: problems
    });
  } catch (error) {
    console.error('Error fetching coding problems:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving coding problems'
    });
  }
};

/**
 * @desc    Get single coding problem by ID or slug (excluding hidden test cases)
 * @route   GET /api/coding/problems/:id
 * @access  Public
 */
const getProblemById = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { id } = req.params;
    let problem;

    if (mongoose.Types.ObjectId.isValid(id)) {
      problem = await CodingProblem.findById(id).select('-hiddenTestCases -__v').lean();
    } else {
      problem = await CodingProblem.findOne({ slug: id.toLowerCase().trim() }).select('-hiddenTestCases -__v').lean();
    }

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Coding problem not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: problem
    });
  } catch (error) {
    console.error('Error fetching problem by ID:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving problem details'
    });
  }
};

/**
 * @desc    Dry run code against public sample test cases only
 * @route   POST /api/coding/run
 * @access  Private (JWT Required)
 */
const runCode = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { problemId, language, code } = req.body;

    // 1. Validate problem ID
    if (!problemId || !mongoose.Types.ObjectId.isValid(problemId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or missing problemId format'
      });
    }

    // 2. Validate language
    const normalizedLang = (language || '').toLowerCase().trim();
    if (!['c', 'cpp', 'java', 'python'].includes(normalizedLang)) {
      return res.status(400).json({
        success: false,
        message: `Unsupported language '${language}'. Supported: c, cpp, java, python`
      });
    }

    // 3. Validate code presence and size limit
    if (!code || typeof code !== 'string' || code.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Source code cannot be empty'
      });
    }

    if (Buffer.byteLength(code, 'utf8') > MAX_CODE_SIZE_BYTES) {
      return res.status(400).json({
        success: false,
        message: 'Source code exceeds maximum allowed size (64 KB)'
      });
    }

    const stdinError = validateStdinPayload(req.body.stdin);
    if (stdinError) {
      return res.status(400).json({ success: false, message: stdinError });
    }

    // Fail-closed guard: Judge0 must be configured
    if (!judge0Service.isConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Code execution service is currently unavailable. Please try again shortly.'
      });
    }

    // 4. Retrieve problem sample test cases
    const problem = await CodingProblem.findById(problemId).select('sampleTestCases supportedLanguages').lean();
    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found in database'
      });
    }

    if (!problem.supportedLanguages.includes(normalizedLang)) {
      return res.status(400).json({
        success: false,
        message: `Language '${normalizedLang}' is not enabled for this problem`
      });
    }

    if (!problem.sampleTestCases || problem.sampleTestCases.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'This problem does not have sample test cases configured'
      });
    }

    // 5. Evaluate each sample test case
    const sampleResults = [];
    let allPassed = true;
    let overallStatus = 'Accepted';
    let maxTimeMs = 0;

    for (let i = 0; i < problem.sampleTestCases.length; i++) {
      const tc = problem.sampleTestCases[i];
      const result = await judge0Service.executeSingleCase({
        language: normalizedLang,
        sourceCode: code,
        stdin: tc.input,
        expectedOutput: tc.output,
        isHidden: false // Public sample: safe to return output for debugging
      });

      if (!result.success) {
        if (result.isServiceUnavailable) {
          return res.status(503).json({
            success: false,
            message: result.error || 'Code execution sandbox is unavailable'
          });
        }
        return res.status(400).json({
          success: false,
          message: result.error || 'Execution validation failed'
        });
      }

      if (result.executionTimeMs > maxTimeMs) {
        maxTimeMs = result.executionTimeMs;
      }

      if (!result.passed) {
        allPassed = false;
        overallStatus = result.status;
      }

      sampleResults.push({
        caseIndex: i + 1,
        input: tc.input,
        expectedOutput: tc.output,
        actualOutput: result.stdout,
        errorOutput: result.stderr,
        compileOutput: result.compileOutput,
        status: result.status,
        passed: result.passed,
        executionTimeMs: result.executionTimeMs
      });

      // Stop on compilation error
      if (result.status === 'Compilation Error') {
        break;
      }
    }

    return res.status(200).json({
      success: true,
      status: overallStatus,
      passed: allPassed,
      totalSamples: problem.sampleTestCases.length,
      passedSamples: sampleResults.filter(r => r.passed).length,
      maxExecutionTimeMs: maxTimeMs,
      results: sampleResults
    });
  } catch (error) {
    console.error('Error running code against sample cases:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error during code execution'
    });
  }
};

/**
 * @desc    Submit code solution against all hidden test cases and persist submission
 * @route   POST /api/coding/submit
 * @access  Private (JWT Required)
 */
const submitCode = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const { problemId, language, code } = req.body;

    // 1. Validate problem ID
    if (!problemId || !mongoose.Types.ObjectId.isValid(problemId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or missing problemId format'
      });
    }

    // 2. Validate language
    const normalizedLang = (language || '').toLowerCase().trim();
    if (!['c', 'cpp', 'java', 'python'].includes(normalizedLang)) {
      return res.status(400).json({
        success: false,
        message: `Unsupported language '${language}'. Supported: c, cpp, java, python`
      });
    }

    // 3. Validate code presence and size
    if (!code || typeof code !== 'string' || code.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Source code cannot be empty'
      });
    }

    if (Buffer.byteLength(code, 'utf8') > MAX_CODE_SIZE_BYTES) {
      return res.status(400).json({
        success: false,
        message: 'Source code exceeds maximum allowed size (64 KB)'
      });
    }

    const stdinError = validateStdinPayload(req.body.stdin);
    if (stdinError) {
      return res.status(400).json({ success: false, message: stdinError });
    }

    // Fail-closed guard: Judge0 must be configured
    if (!judge0Service.isConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Code execution service is currently unavailable. Please try again shortly.'
      });
    }

    // 4. Retrieve problem with hidden test cases
    const problem = await CodingProblem.findById(problemId)
      .select('+hiddenTestCases title difficulty supportedLanguages sampleTestCases')
      .lean();

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found in database'
      });
    }

    if (!problem.supportedLanguages.includes(normalizedLang)) {
      return res.status(400).json({
        success: false,
        message: `Language '${normalizedLang}' is not supported for this problem`
      });
    }

    // Combine sample test cases and hidden test cases for comprehensive evaluation
    const allEvaluationCases = [];

    if (Array.isArray(problem.sampleTestCases)) {
      problem.sampleTestCases.forEach(stc => {
        allEvaluationCases.push({
          input: stc.input,
          expectedOutput: stc.output
        });
      });
    }

    if (Array.isArray(problem.hiddenTestCases)) {
      problem.hiddenTestCases.forEach(htc => {
        allEvaluationCases.push({
          input: htc.input,
          expectedOutput: htc.expectedOutput
        });
      });
    }

    if (allEvaluationCases.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No test cases configured for this problem'
      });
    }

    // 5. Evaluate code strictly using Judge0 service (with isHidden: true)
    const evalResult = await judge0Service.evaluateTestCases({
      language: normalizedLang,
      sourceCode: code,
      testCases: allEvaluationCases,
      isHidden: true // CRITICAL: Suppresses hidden test inputs and expected outputs
    });

    if (!evalResult.success) {
      if (evalResult.isServiceUnavailable) {
        return res.status(503).json({
          success: false,
          message: evalResult.error || 'Code execution service is currently unavailable'
        });
      }
      return res.status(400).json({
        success: false,
        message: evalResult.error || 'Submission evaluation failed'
      });
    }

    // 6. Save submission record in MongoDB
    // Never trust client student ID: always use authenticated req.user._id
    const submission = await CodingSubmission.create({
      student: req.user._id,
      problem: problem._id,
      problemTitle: problem.title,
      difficulty: problem.difficulty,
      language: normalizedLang,
      code,
      status: evalResult.status,
      totalTestCases: evalResult.totalTestCases,
      passedTestCases: evalResult.passedTestCases,
      executionTimeMs: evalResult.executionTimeMs,
      compileOutput: evalResult.compileOutput
    });

    // 7. Return safe evaluation results (zero hidden test inputs or outputs)
    return res.status(200).json({
      success: true,
      message: 'Code evaluated and submission recorded successfully',
      submission: {
        id: submission._id,
        problemId: problem._id,
        problemTitle: problem.title,
        difficulty: problem.difficulty,
        language: submission.language,
        status: submission.status,
        totalTestCases: submission.totalTestCases,
        passedTestCases: submission.passedTestCases,
        executionTimeMs: submission.executionTimeMs,
        compileOutput: submission.compileOutput,
        createdAt: submission.createdAt
      }
    });
  } catch (error) {
    console.error('Error submitting code solution:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while evaluating and saving submission'
    });
  }
};

/**
 * @desc    Get submission history for the logged-in student (strictly isolated by req.user._id)
 * @route   GET /api/coding/history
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
    const { problemId, status, language, limit = 50 } = req.query;

    // Security: Filter strictly by the authenticated student ID
    const filter = { student: req.user._id };

    if (problemId && mongoose.Types.ObjectId.isValid(problemId)) {
      filter.problem = problemId;
    }

    if (status) {
      filter.status = status;
    }

    if (language) {
      filter.language = language.toLowerCase().trim();
    }

    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);

    const history = await CodingSubmission.find(filter)
      .sort({ createdAt: -1 })
      .limit(safeLimit)
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    console.error('Error fetching coding submission history:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving submission history'
    });
  }
};

/**
 * @desc    Get student coding progress and analytics (unique solved problems, difficulty breakdown, language stats)
 * @route   GET /api/coding/progress
 * @access  Private (JWT Required)
 */
const getProgress = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please verify MongoDB connection.'
    });
  }

  try {
    const studentId = req.user._id;
    const studentObjectId = new mongoose.Types.ObjectId(studentId);

    // 1. Total submissions by this student
    const totalSubmissions = await CodingSubmission.countDocuments({ student: studentId });

    // 2. Unique solved problem IDs (count a problem as solved only once)
    const uniqueSolvedProblemIds = await CodingSubmission.distinct('problem', {
      student: studentId,
      status: 'Accepted'
    });
    const uniqueSolvedCount = uniqueSolvedProblemIds.length;

    // 3. Solved unique problems aggregated by difficulty
    const solvedByDifficultyAgg = await CodingSubmission.aggregate([
      { $match: { student: studentObjectId, status: 'Accepted' } },
      { $group: { _id: { problem: '$problem', difficulty: '$difficulty' } } },
      { $group: { _id: '$_id.difficulty', count: { $sum: 1 } } }
    ]);

    const solvedDifficultyMap = { Easy: 0, Medium: 0, Hard: 0 };
    solvedByDifficultyAgg.forEach(item => {
      if (solvedDifficultyMap[item._id] !== undefined) {
        solvedDifficultyMap[item._id] = item.count;
      }
    });

    // 4. Total available problems in database aggregated by difficulty
    const totalByDifficultyAgg = await CodingProblem.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);

    const totalDifficultyMap = { Easy: 0, Medium: 0, Hard: 0 };
    let totalAvailableProblems = 0;
    totalByDifficultyAgg.forEach(item => {
      if (totalDifficultyMap[item._id] !== undefined) {
        totalDifficultyMap[item._id] = item.count;
        totalAvailableProblems += item.count;
      }
    });

    // 5. Accepted solutions breakdown by programming language
    const languageAgg = await CodingSubmission.aggregate([
      { $match: { student: studentObjectId, status: 'Accepted' } },
      { $group: { _id: '$language', count: { $sum: 1 } } }
    ]);

    const languageBreakdown = { c: 0, cpp: 0, java: 0, python: 0 };
    languageAgg.forEach(item => {
      if (languageBreakdown[item._id] !== undefined) {
        languageBreakdown[item._id] = item.count;
      }
    });

    // 6. Overall acceptance rate
    const totalAcceptedSubmissions = await CodingSubmission.countDocuments({
      student: studentId,
      status: 'Accepted'
    });
    const acceptanceRate = totalSubmissions > 0
      ? Math.round((totalAcceptedSubmissions / totalSubmissions) * 100)
      : 0;

    return res.status(200).json({
      success: true,
      data: {
        totalSubmissions,
        totalAcceptedSubmissions,
        uniqueSolvedCount,
        totalAvailableProblems,
        acceptanceRate,
        difficultyBreakdown: {
          Easy: { solved: solvedDifficultyMap.Easy, total: totalDifficultyMap.Easy },
          Medium: { solved: solvedDifficultyMap.Medium, total: totalDifficultyMap.Medium },
          Hard: { solved: solvedDifficultyMap.Hard, total: totalDifficultyMap.Hard }
        },
        languageBreakdown,
        solvedProblemIds: uniqueSolvedProblemIds
      }
    });
  } catch (error) {
    console.error('Error fetching coding progress stats:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while calculating coding progress'
    });
  }
};

module.exports = {
  getProblems,
  getProblemById,
  runCode,
  submitCode,
  getHistory,
  getProgress
};
