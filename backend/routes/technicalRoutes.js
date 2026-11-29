const express = require('express');
const router = express.Router();
const {
  getQuestions,
  getSubjects,
  submitTest,
  getHistory
} = require('../controllers/technicalController');
const { protect } = require('../middleware/authMiddleware');

// All technical test endpoints are protected and personalized to the student
router.use(protect);

router.get('/questions', getQuestions);
router.get('/subjects', getSubjects);
router.post('/submit', submitTest);
router.get('/history', getHistory);

module.exports = router;
