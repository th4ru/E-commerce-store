// routes/productRoutes.js - Product Routes
const express = require('express');
const productController = require('../controllers/productController');
const { verifyToken, verifyAdmin, optionalToken } = require('../middleware/auth');
const { validateProduct } = require('../middleware/validation');

const router = express.Router();

/**
 * Public Routes (no authentication required)
 */

// Get all products with filters
router.get('/', optionalToken, productController.getAllProducts);

// Get product by ID
// Get all categories
// NOTE: Keep this above the '/:id' param route so 'categories' isn't
// interpreted as an ID by the param route.
router.get('/categories', productController.getCategories);

// Get product by ID
router.get('/:id', optionalToken, productController.getProductById);

/**
 * Protected Routes (admin only)
 */

// Create new product
router.post('/', verifyToken, verifyAdmin, validateProduct, productController.createProduct);

// Update product
router.put('/:id', verifyToken, verifyAdmin, validateProduct, productController.updateProduct);

// Delete product
router.delete('/:id', verifyToken, verifyAdmin, productController.deleteProduct);

module.exports = router;
