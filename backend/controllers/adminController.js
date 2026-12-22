const mongoose = require('mongoose');
const User = require('../models/User');
const AptitudeQuestion = require('../models/AptitudeQuestion');
const AptitudeResult = require('../models/AptitudeResult');
const TechnicalQuestion = require('../models/TechnicalQuestion');
const TechnicalResult = require('../models/TechnicalResult');
const CodingProblem = require('../models/CodingProblem');
const CodingSubmission = require('../models/CodingSubmission');
const InterviewQuestion = require('../models/InterviewQuestion');

/**
 * Check if MongoDB connection is ready
 */
const isDatabaseConnected = () => mongoose.connection.readyState === 1;

/**
 * Escape regular expression special characters to avoid ReDoS or regex injection
 */
const escapeRegex = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Matches only explicit 'student' accounts and legacy pre-role student records
 * (missing or null role). Strictly excludes 'admin' and any unexpected roles.
 */
const STUDENT_ROLE_FILTER = {
  $or: [
    { role: 'student' },
    { role: { $exists: false } },
    { role: null }
  ]
};

/**
 * @desc    Get portal overview metrics
 * @route   GET /api/admin/overview
 * @access  Private/Admin
 */
exports.getOverview = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable'
    });
  }

  try {
    const [
      totalStudents,
      totalAdmins,
      aptitudeQuestionCount,
      technicalQuestionCount,
      codingProblemCount,
      interviewQuestionCount,
      aptitudeTestCount,
      technicalTestCount,
      codingSubmissionCount
    ] = await Promise.all([
      User.countDocuments(STUDENT_ROLE_FILTER),
      User.countDocuments({ role: 'admin' }),
      AptitudeQuestion.countDocuments(),
      TechnicalQuestion.countDocuments(),
      CodingProblem.countDocuments(),
      InterviewQuestion.countDocuments(),
      AptitudeResult.countDocuments(),
      TechnicalResult.countDocuments(),
      CodingSubmission.countDocuments()
    ]);

    return res.status(200).json({
      success: true,
      data: {
        students: {
          total: totalStudents,
          admins: totalAdmins
        },
        content: {
          aptitudeQuestions: aptitudeQuestionCount,
          technicalQuestions: technicalQuestionCount,
          codingProblems: codingProblemCount,
          interviewQuestions: interviewQuestionCount,
          totalQuestions: aptitudeQuestionCount + technicalQuestionCount + interviewQuestionCount
        },
        activity: {
          aptitudeTestsCompleted: aptitudeTestCount,
          technicalTestsCompleted: technicalTestCount,
          codingSubmissions: codingSubmissionCount,
          totalAssessments: aptitudeTestCount + technicalTestCount + codingSubmissionCount
        }
      }
    });
  } catch (error) {
    console.error('Error fetching admin overview:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error retrieving administration overview'
    });
  }
};

/**
 * @desc    Get paginated, searchable, and filterable students list
 * @route   GET /api/admin/students
 * @access  Private/Admin
 */
exports.getStudents = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable'
    });
  }

  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const skip = (page - 1) * limit;

    const conditions = [STUDENT_ROLE_FILTER];

    // Search filter (name or email)
    if (req.query.search && typeof req.query.search === 'string') {
      const cleanSearch = req.query.search.trim();
      if (cleanSearch) {
        const regex = new RegExp(escapeRegex(cleanSearch), 'i');
        conditions.push({
          $or: [
            { name: regex },
            { email: regex }
          ]
        });
      }
    }

    // Branch filter
    if (req.query.branch && typeof req.query.branch === 'string') {
      const cleanBranch = req.query.branch.trim();
      if (cleanBranch) {
        conditions.push({ branch: cleanBranch });
      }
    }

    const query = conditions.length === 1 ? STUDENT_ROLE_FILTER : { $and: conditions };

    const [total, students] = await Promise.all([
      User.countDocuments(query),
      User.find(query)
        .select('-password -__v')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
    ]);

    const normalizedStudents = students.map(s => ({
      ...s,
      role: s.role || 'student'
    }));

    const totalPages = Math.ceil(total / limit) || 1;

    return res.status(200).json({
      success: true,
      data: {
        students: normalizedStudents,
        pagination: {
          total,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Error fetching students list:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error retrieving students list'
    });
  }
};

/**
 * @desc    Get detailed student profile and comprehensive assessment history
 * @route   GET /api/admin/students/:id
 * @access  Private/Admin
 */
exports.getStudentDetails = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable'
    });
  }

  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid student ID format'
    });
  }

  try {
    const student = await User.findOne({ $and: [{ _id: id }, STUDENT_ROLE_FILTER] })
      .select('-password -__v')
      .lean();

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student record not found'
      });
    }

    student.role = student.role || 'student';

    // Retrieve assessment and test history in parallel
    const [aptitudeResults, technicalResults, codingSubmissions] = await Promise.all([
      AptitudeResult.find({ student: id })
        .select('-details')
        .sort({ createdAt: -1 })
        .limit(50)
        .lean(),
      TechnicalResult.find({ student: id })
        .select('-details')
        .sort({ createdAt: -1 })
        .limit(50)
        .lean(),
      CodingSubmission.find({ student: id })
        .select('-code')
        .sort({ createdAt: -1 })
        .limit(50)
        .lean()
    ]);

    // Aggregate summary metrics
    const aptitudeAttempts = aptitudeResults.length;
    const technicalAttempts = technicalResults.length;
    const codingAttempts = codingSubmissions.length;

    const avgAptitudeAccuracy = aptitudeAttempts > 0
      ? Math.round(aptitudeResults.reduce((acc, curr) => acc + (curr.accuracy || 0), 0) / aptitudeAttempts)
      : 0;

    const avgTechnicalAccuracy = technicalAttempts > 0
      ? Math.round(technicalResults.reduce((acc, curr) => acc + (curr.accuracy || 0), 0) / technicalAttempts)
      : 0;

    const codingAccepted = codingSubmissions.filter(sub => sub.status === 'Accepted').length;

    return res.status(200).json({
      success: true,
      data: {
        student,
        metrics: {
          aptitude: {
            testsTaken: aptitudeAttempts,
            averageAccuracy: avgAptitudeAccuracy
          },
          technical: {
            testsTaken: technicalAttempts,
            averageAccuracy: avgTechnicalAccuracy
          },
          coding: {
            totalSubmissions: codingAttempts,
            acceptedSubmissions: codingAccepted
          }
        },
        recentHistory: {
          aptitudeResults,
          technicalResults,
          codingSubmissions
        }
      }
    });
  } catch (error) {
    console.error('Error fetching student details:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error retrieving student details'
    });
  }
};
