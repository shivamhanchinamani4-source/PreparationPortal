const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

/**
 * Protect routes - Verifies JWT Bearer token and attaches current user to req.user
 */
const protect = async (req, res, next) => {
  let token;

  // Check for Bearer token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authorization token provided'
    });
  }

  // Ensure JWT_SECRET is configured
  if (!process.env.JWT_SECRET) {
    console.error('CRITICAL: JWT_SECRET is not configured in environment variables');
    return res.status(500).json({
      success: false,
      message: 'Authentication configuration error on server'
    });
  }

  try {
    // Verify token validity first
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Verify database availability before querying user
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database service is currently unavailable. Please verify MongoDB connection.'
      });
    }

    // Fetch user without password field
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authorization token'
    });
  }
};

/**
 * Authorize Administrator - Enforces role-based access control (RBAC).
 * Requires req.user to be populated by the protect middleware.
 * Returns HTTP 403 Forbidden if the authenticated user is not an administrator.
 */
const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required before checking authorization'
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Administrator privileges required.'
    });
  }

  next();
};

module.exports = { protect, requireAdmin };
