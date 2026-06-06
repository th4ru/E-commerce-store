// controllers/cartController.js - Shopping Cart Controller
const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * Get user's cart
 */
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await Cart.getCart(userId);
    const total = await Cart.calculateTotal(userId);

    return res.status(200).json({
      success: true,
      items: cartItems,
      total,
      count: cartItems.length
    });
  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching cart',
      error: error.message
    });
  }
};

/**
 * Add product to cart
 */
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product_id, quantity } = req.body;

    // Check if product exists
    const product = await Product.getById(product_id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check stock availability
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items available in stock`
      });
    }

    // Add to cart
    const cartItemId = await Cart.addItem(userId, product_id, quantity);

    return res.status(200).json({
      success: true,
      message: 'Product added to cart successfully',
      cartItemId
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error adding to cart',
      error: error.message
    });
  }
};

/**
 * Update cart item quantity
 */
exports.updateCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product_id, quantity } = req.body;

    // Check if product exists
    const product = await Product.getById(product_id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check stock availability
    if (quantity > 0 && product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock} items available in stock`
      });
    }

    // Update quantity
    const updated = await Cart.updateQuantity(userId, product_id, quantity);

    if (updated) {
      return res.status(200).json({
        success: true,
        message: 'Cart updated successfully'
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Failed to update cart'
      });
    }
  } catch (error) {
    console.error('Update cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating cart',
      error: error.message
    });
  }
};

/**
 * Remove item from cart
 */
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product_id } = req.params;

    const removed = await Cart.removeItem(userId, product_id);

    if (removed) {
      return res.status(200).json({
        success: true,
        message: 'Item removed from cart'
      });
    } else {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
  } catch (error) {
    console.error('Remove from cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error removing from cart',
      error: error.message
    });
  }
};

/**
 * Clear entire cart
 */
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.id;
    await Cart.clearCart(userId);

    return res.status(200).json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error clearing cart',
      error: error.message
    });
  }
};

/**
 * Get cart count
 */
exports.getCartCount = async (req, res) => {
  try {
    const userId = req.user.id;
    const count = await Cart.getCartCount(userId);

    return res.status(200).json({
      success: true,
      count
    });
  } catch (error) {
    console.error('Get cart count error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error getting cart count',
      error: error.message
    });
  }
};
