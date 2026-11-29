const express = require('express');
const router = express.Router();
const {
  getQuestions,
  submitTest,
  getHistory
} = require('../controllers/aptitudeController');
const { protect } = require('../middleware/authMiddleware');

// Public route to fetch test questions (answers and explanations are hidden)
router.get('/questions', getQuestions);

// Protected routes (JWT authentication required)
router.post('/submit', protect, submitTest);
router.get('/history', protect, getHistory);

module.exports = router;
