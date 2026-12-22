const express = require('express');
const router = express.Router();
const {
  getMeta,
  getQuestions,
  checkAnswer,
  submitTest,
  getHistory
} = require('../controllers/aptitudeController');
const { protect } = require('../middleware/authMiddleware');

// Public metadata and question retrieval routes (answers and explanations are never exposed)
router.get('/meta', getMeta);
router.get('/questions', getQuestions);

// Protected student assessment and practice routes (JWT authentication required)
router.post('/check-answer', protect, checkAnswer);
router.post('/submit', protect, submitTest);
router.get('/history', protect, getHistory);

module.exports = router;
