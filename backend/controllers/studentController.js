const mongoose = require('mongoose');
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
 * @desc    Get list of all supported engineering branches
 * @route   GET /api/student/branches
 * @access  Public
 */
const getSupportedBranches = (req, res) => {
  return res.status(200).json({
    success: true,
    count: SUPPORTED_BRANCHES.length,
    branches: SUPPORTED_BRANCHES
  });
};

/**
 * @desc    Get current student profile (including branch, semester, college)
 * @route   GET /api/student/profile
 * @access  Private (JWT Required)
 */
const getProfile = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please check your MongoDB connection.'
    });
  }

  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }

    return res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Error fetching student profile:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving student profile'
    });
  }
};

/**
 * @desc    Update current student profile (Full Name, Branch, Semester, College)
 * @route   PUT /api/student/profile
 * @access  Private (JWT Required)
 */
const updateProfile = async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please check your MongoDB connection.'
    });
  }

  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request payload format'
      });
    }

    const { name, branch, semester, college } = req.body;
    const updates = {};
    let hasUpdate = false;

    // 1. Validate name if provided
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid, non-empty full name'
        });
      }
      const trimmedName = name.trim();
      if (trimmedName.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Full name cannot exceed 100 characters'
        });
      }
      updates.name = trimmedName;
      hasUpdate = true;
    }

    // 2. Validate branch if provided
    if (branch !== undefined) {
      if (typeof branch !== 'string' || !SUPPORTED_BRANCHES.includes(branch)) {
        return res.status(400).json({
          success: false,
          message: `Invalid engineering branch. Supported branches are: ${SUPPORTED_BRANCHES.join(', ')}`
        });
      }
      updates.branch = branch;
      hasUpdate = true;
    }

    // 3. Validate semester if provided (accepts integers 1-8 or integer strings '1'-'8' from HTML select)
    if (semester !== undefined) {
      let parsedSemester = null;
      if (typeof semester === 'number' && Number.isInteger(semester) && semester >= 1 && semester <= 8) {
        parsedSemester = semester;
      } else if (typeof semester === 'string' && /^[1-8]$/.test(semester.trim())) {
        parsedSemester = Number.parseInt(semester.trim(), 10);
      }

      if (parsedSemester === null) {
        return res.status(400).json({
          success: false,
          message: 'Current semester must be an integer between 1 and 8'
        });
      }
      updates.semester = parsedSemester;
      hasUpdate = true;
    }

    // 4. Validate college if provided
    if (college !== undefined) {
      if (typeof college !== 'string' || college.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'College name must be a valid, non-empty string'
        });
      }
      const trimmedCollege = college.trim();
      if (trimmedCollege.length > 150) {
        return res.status(400).json({
          success: false,
          message: 'College name cannot exceed 150 characters'
        });
      }
      updates.college = trimmedCollege;
      hasUpdate = true;
    }

    if (!hasUpdate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one valid field to update (name, branch, semester, college)'
      });
    }

    // Update only the authenticated student's profile
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { returnDocument: 'after', runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Error updating student profile:', error?.name || 'UnexpectedError');
    return res.status(500).json({
      success: false,
      message: 'Server error while updating student profile'
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getSupportedBranches
};
