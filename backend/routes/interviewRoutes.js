const express = require('express');
const router = express.Router();
const {
  getMeta,
  getQuestions,
  getProgress,
  toggleBookmark,
  toggleComplete,
  syncProgress
} = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

// Public routes for reading interview questions & metadata
router.get('/meta', getMeta);
router.get('/questions', getQuestions);

// Protected student-specific interview progress & bookmark routes (JWT Required)
router.get('/progress', protect, getProgress);
router.post('/progress/bookmark', protect, toggleBookmark);
router.post('/progress/complete', protect, toggleComplete);
router.post('/progress/sync', protect, syncProgress);

module.exports = router;
