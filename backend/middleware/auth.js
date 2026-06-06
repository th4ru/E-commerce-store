// middleware/auth.js - JWT Authentication Middleware
const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token
 * Protects routes that require authentication
 */
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];

  // Extract token from "Bearer <token>" format
  const bearerToken = token && token.split(' ')[1];

  if (!bearerToken) {
    return res.status(401).json({
      success: false,
      message: 'No token provided. Please log in.'
    });
  }

  try {
    const decoded = jwt.verify(bearerToken, process.env.JWT_SECRET || 'default_secret');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.'
    });
  }
};

/**
 * Middleware to verify if user is an admin
 */
const verifyAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized access.'
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }

  next();
};

/**
 * Optional token verification (doesn't fail if no token provided)
 */
const optionalToken = (req, res, next) => {
  const token = req.headers['authorization'];
  const bearerToken = token && token.split(' ')[1];

  if (bearerToken) {
    try {
      const decoded = jwt.verify(bearerToken, process.env.JWT_SECRET || 'default_secret');
      req.user = decoded;
    } catch (error) {
      // Silently ignore invalid tokens in optional verification
    }
  }
  next();
};

module.exports = { verifyToken, verifyAdmin, optionalToken };
