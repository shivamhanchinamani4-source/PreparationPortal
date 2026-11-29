const express = require('express');
const router = express.Router();
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

/**
 * Enforce authentication and administrative privilege for all admin routes.
 * Every request to /api/admin/* must pass through protect and requireAdmin.
 */
router.use(protect);
router.use(requireAdmin);

/**
 * @route   GET /api/admin/overview
 * @desc    Get portal stats and metrics overview
 * @access  Private/Admin
 */
router.get('/overview', adminController.getOverview);

/**
 * @route   GET /api/admin/students
 * @desc    Get paginated, searchable list of students
 * @access  Private/Admin
 */
router.get('/students', adminController.getStudents);

/**
 * @route   GET /api/admin/students/:id
 * @desc    Get detailed student profile and assessment history
 * @access  Private/Admin
 */
router.get('/students/:id', adminController.getStudentDetails);

module.exports = router;
