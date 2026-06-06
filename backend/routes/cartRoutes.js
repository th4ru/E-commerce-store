// routes/cartRoutes.js - Shopping Cart Routes
const express = require('express');
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middleware/auth');
const { validateCartItem } = require('../middleware/validation');

const router = express.Router();

// All cart routes require authentication
router.use(verifyToken);

/**
 * Cart Routes (protected)
 */

// Get user's cart
router.get('/', cartController.getCart);

// Get cart count
router.get('/count', cartController.getCartCount);

// Add product to cart
router.post('/add', validateCartItem, cartController.addToCart);

// Update cart item quantity
router.put('/update', validateCartItem, cartController.updateCart);

// Remove item from cart
router.delete('/remove/:product_id', cartController.removeFromCart);

// Clear entire cart
router.delete('/clear', cartController.clearCart);

module.exports = router;
