// controllers/orderController.js - Order Controller
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * Create a new order from cart
 */
exports.checkout = async (req, res) => {
  try {
    const userId = req.user.id;
    const { shipping_address } = req.body;

    // Get user's cart
    const cartItems = await Cart.getCart(userId);

    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Calculate total and check stock for all items
    let totalAmount = 0;
    for (const item of cartItems) {
      // Check stock
      const product = await Product.getById(item.product_id);
      if (!product || product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.name}`
        });
      }
      totalAmount += item.quantity * item.price;
    }

    // Create order
    const orderId = await Order.create({
      user_id: userId,
      total_amount: totalAmount,
      shipping_address
    });

    // Add order items
    const orderItems = cartItems.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    }));
    await Order.addItems(orderId, orderItems);

    // Update product stock
    for (const item of cartItems) {
      await Product.updateStock(item.product_id, item.quantity);
    }

    // Clear cart
    await Cart.clearCart(userId);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderId,
      totalAmount
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error during checkout',
      error: error.message
    });
  }
};

/**
 * Get order by ID
 */
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.getById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Verify user owns this order if not admin
    if (req.user.role !== 'admin' && order.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    return res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message
    });
  }
};

/**
 * Get user's order history
 */
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.getUserOrders(userId);

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get user orders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

/**
 * Get all orders (admin only)
 */
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.getAll();

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

/**
 * Update order status (admin only)
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Check if order exists
    const order = await Order.getById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const updated = await Order.updateStatus(id, status);

    if (updated) {
      return res.status(200).json({
        success: true,
        message: 'Order status updated successfully'
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Failed to update order status'
      });
    }
  } catch (error) {
    console.error('Update order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating order',
      error: error.message
    });
  }
};

/**
 * Cancel order
 */
exports.cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Get order
    const order = await Order.getById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (req.user.role !== 'admin' && order.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to cancel this order'
      });
    }

    // Check order status
    if (order.status !== 'pending' && order.status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel order with status: ${order.status}`
      });
    }

    const cancelled = await Order.cancel(id);

    if (cancelled) {
      return res.status(200).json({
        success: true,
        message: 'Order cancelled successfully'
      });
    } else {
      return res.status(500).json({
        success: false,
        message: 'Failed to cancel order'
      });
    }
  } catch (error) {
    console.error('Cancel order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error cancelling order',
      error: error.message
    });
  }
};

/**
 * Get order statistics (admin only)
 */
exports.getOrderStatistics = async (req, res) => {
  try {
    const stats = await Order.getStatistics();

    return res.status(200).json({
      success: true,
      statistics: stats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};
