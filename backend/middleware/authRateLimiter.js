const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for failed student/admin login attempts (POST /api/auth/login).
 * Counts failed attempts (non-2xx responses) so legitimate successful logins
 * are not penalized during normal student usage.
 */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many failed login attempts. Please wait 15 minutes before trying again.'
  }
});

/**
 * Rate limiter for public student registration (POST /api/auth/register).
 * Prevents automated account creation spam while allowing normal registration attempts.
 */
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many registration attempts from this IP. Please try again later.'
  }
});

module.exports = {
  loginLimiter,
  registerLimiter
};
