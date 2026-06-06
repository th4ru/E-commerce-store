// routes/authRoutes.js - Authentication Routes
const express = require('express');
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
const { validateRegistration, validateLogin } = require('../middleware/validation');

const router = express.Router();

/**
 * Public Routes
 */

// Register new user
router.post('/register', validateRegistration, authController.register);

// Login user
router.post('/login', validateLogin, authController.login);

// Admin login
router.post('/admin-login', validateLogin, authController.adminLogin);

/**
 * Protected Routes (require authentication)
 */

// Get current user profile
router.get('/me', verifyToken, authController.getCurrentUser);

// Logout
router.post('/logout', verifyToken, authController.logout);

module.exports = router;
