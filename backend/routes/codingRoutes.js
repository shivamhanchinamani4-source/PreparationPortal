const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblemById,
  runCode,
  submitCode,
  getHistory,
  getProgress
} = require('../controllers/codingController');
const { protect } = require('../middleware/authMiddleware');
const { runCodeLimiter, submitCodeLimiter } = require('../middleware/codingRateLimiter');

// Public endpoints to browse coding challenges
router.get('/problems', getProblems);
router.get('/problems/:id', getProblemById);

// Protected endpoints (JWT required) with dedicated rate limiting
router.post('/run', protect, runCodeLimiter, runCode);
router.post('/submit', protect, submitCodeLimiter, submitCode);
router.get('/history', protect, getHistory);
router.get('/progress', protect, getProgress);

module.exports = router;
