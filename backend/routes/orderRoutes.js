// routes/orderRoutes.js - Order Routes
const express = require('express');
const orderController = require('../controllers/orderController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const { validateCheckout } = require('../middleware/validation');

const router = express.Router();

// All order routes require authentication
router.use(verifyToken);

/**
 * Customer Routes
 */

// Place order (checkout)
router.post('/checkout', validateCheckout, orderController.checkout);

// Get order by ID
router.get('/:id', orderController.getOrder);

// Get user's order history
router.get('/', orderController.getUserOrders);

// Cancel order
router.post('/:id/cancel', orderController.cancelOrder);

/**
 * Admin Routes
 */

// Get all orders (admin)
router.get('/admin/all', verifyAdmin, orderController.getAllOrders);

// Update order status (admin)
router.put('/admin/:id/status', verifyAdmin, orderController.updateOrderStatus);

// Get order statistics (admin)
router.get('/admin/statistics', verifyAdmin, orderController.getOrderStatistics);

module.exports = router;
