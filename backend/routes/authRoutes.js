const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { loginLimiter, registerLimiter } = require('../middleware/authRateLimiter');

// Public authentication routes (protected with dedicated rate limiters)
router.post('/register', registerLimiter, register);
router.post('/login', loginLimiter, login);

// Protected student profile route
router.get('/me', protect, getMe);

module.exports = router;
