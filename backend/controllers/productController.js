// controllers/productController.js - Product Controller
const Product = require('../models/Product');

/**
 * Get all products with optional filters
 */
exports.getAllProducts = async (req, res) => {
  try {
    const { category, search, limit } = req.query;
    const filters = {
      category,
      search,
      limit: limit ? parseInt(limit) : null
    };

    const products = await Product.getAll(filters);

    return res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
};

/**
 * Get single product by ID
 */
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.getById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    return res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    console.error('Get product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
};

/**
 * Get all categories
 */
exports.getCategories = async (req, res) => {
  try {
    const categories = await Product.getCategories();

    return res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

/**
 * Create new product (admin only)
 */
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, image_url } = req.body;

    const productId = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      image_url
    });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      productId
    });
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
};

/**
 * Update product (admin only)
 */
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock, category, image_url } = req.body;

    // Check if product exists
    const product = await Product.getById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const updated = await Product.update(id, {
      name,
      description,
      price,
      stock,
      category,
      image_url
    });

    if (updated) {
      return res.status(200).json({
        success: true,
        message: 'Product updated successfully'
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Failed to update product'
      });
    }
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    });
  }
};

/**
 * Delete product (admin only)
 */
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if product exists
    const product = await Product.getById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const deleted = await Product.delete(id);

    if (deleted) {
      return res.status(200).json({
        success: true,
        message: 'Product deleted successfully'
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Failed to delete product'
      });
    }
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
};
