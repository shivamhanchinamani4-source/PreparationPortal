const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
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
 * Helper to generate JWT token using JWT_SECRET from .env
 */
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables');
  }
  return jwt.sign({ id }, secret, { expiresIn: '30d' });
};

/**
 * Helper to check MongoDB connection status
 */
const isDatabaseConnected = () => {
  return mongoose.connection.readyState === 1;
};

const isPlainObject = (value) => {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
};

/**
 * @desc    Register a new student
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res) => {
  // Check if MongoDB is connected
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please try again shortly.'
    });
  }

  try {
    if (!isPlainObject(req.body)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request payload format'
      });
    }

    const { name, email, password, branch, semester, college } = req.body;

    // Validate presence and strict string types before trimming (prevents NoSQL/operator object injection)
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid text values for full name, email, and password'
      });
    }

    const trimmedName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!trimmedName || !cleanEmail || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, and password'
      });
    }

    if (trimmedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Full name cannot exceed 100 characters'
      });
    }

    if (cleanEmail.length > 254) {
      return res.status(400).json({
        success: false,
        message: 'Email address cannot exceed 254 characters'
      });
    }

    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    // Validate password length bounds
    if (password.length < 6 || password.length > 128) {
      return res.status(400).json({
        success: false,
        message: 'Password must be between 6 and 128 characters long'
      });
    }

    // Validate optional branch if provided (never silently default unknown branch to CSE)
    let validatedBranch = null;
    if (branch !== undefined && branch !== null && branch !== '') {
      if (typeof branch !== 'string' || !SUPPORTED_BRANCHES.includes(branch)) {
        return res.status(400).json({
          success: false,
          message: `Invalid engineering branch. Supported branches are: ${SUPPORTED_BRANCHES.join(', ')}`
        });
      }
      validatedBranch = branch;
    }

    // Validate optional semester (1-8 integer or integer string '1'-'8')
    let validatedSemester = null;
    if (semester !== undefined && semester !== null && semester !== '') {
      if (typeof semester === 'number' && Number.isInteger(semester) && semester >= 1 && semester <= 8) {
        validatedSemester = semester;
      } else if (typeof semester === 'string' && /^[1-8]$/.test(semester.trim())) {
        validatedSemester = Number.parseInt(semester.trim(), 10);
      } else {
        return res.status(400).json({
          success: false,
          message: 'Current semester must be an integer between 1 and 8'
        });
      }
    }

    // Validate optional college string
    let validatedCollege = null;
    if (college !== undefined && college !== null && college !== '') {
      if (typeof college !== 'string' || college.trim().length === 0) {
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
      validatedCollege = trimmedCollege;
    }

    // Check for existing user with identical email
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists'
      });
    }

    // Hash password with salt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user in MongoDB - strictly enforce role: 'student' (ignoring any client-supplied role)
    const user = await User.create({
      name: trimmedName,
      email: cleanEmail,
      password: hashedPassword,
      branch: validatedBranch,
      semester: validatedSemester,
      college: validatedCollege,
      role: 'student'
    });

    // Generate JWT token
    const token = generateToken(user._id);

    // Send response (password is never exposed)
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        branch: user.branch ?? null,
        semester: user.semester ?? null,
        college: user.college ?? null,
        role: user.role || 'student',
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Registration error:', error?.name || 'UnexpectedError');
    return res.status(500).json({
      success: false,
      message: 'Server error during student registration'
    });
  }
};

/**
 * @desc    Authenticate student & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res) => {
  // Check if MongoDB is connected
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      success: false,
      message: 'Database service is currently unavailable. Please try again shortly.'
    });
  }

  try {
    if (!isPlainObject(req.body)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request payload format'
      });
    }

    const { email, password } = req.body;

    // Validate input presence and strict string types (prevents NoSQL/operator object injection)
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid string email and password values'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;

    if (!cleanEmail || !password || cleanEmail.length > 254 || password.length > 128 || !emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email and password'
      });
    }

    // Query user and explicitly include password for validation
    const user = await User.findOne({ email: cleanEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Compare passwords
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = generateToken(user._id);

    // Return response without password
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        branch: user.branch ?? null,
        semester: user.semester ?? null,
        college: user.college ?? null,
        role: user.role || 'student',
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Login error:', error?.name || 'UnexpectedError');
    return res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

/**
 * @desc    Get current logged in student profile
 * @route   GET /api/auth/me
 * @access  Private (Protected by JWT)
 */
const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user
  });
};

module.exports = {
  register,
  login,
  getMe
};
