const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getSupportedBranches
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

// Public endpoint to retrieve all supported engineering branches
router.get('/branches', getSupportedBranches);

// Protected student profile endpoints (JWT required)
router.route('/profile')
  .get(protect, getProfile)
  .put(protect, updateProfile);

module.exports = router;
