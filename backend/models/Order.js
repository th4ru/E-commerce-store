// models/Order.js - Order Model
const db = require('../config/database');

class Order {
  /**
   * Create a new order
   */
  static async create(orderData) {
    const { user_id, total_amount, shipping_address } = orderData;
    const query = 'INSERT INTO orders (user_id, total_amount, shipping_address, status, created_at) VALUES (?, ?, ?, ?, NOW())';
    const [result] = await db.query(query, [user_id, total_amount, shipping_address, 'pending']);
    return result.insertId;
  }

  /**
   * Add items to order
   */
  static async addItems(orderId, items) {
    const query = 'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)';

    for (const item of items) {
      await db.query(query, [orderId, item.product_id, item.quantity, item.price]);
    }
  }

  /**
   * Get order by ID with all details
   */
  static async getById(id) {
    const orderQuery = 'SELECT * FROM orders WHERE id = ?';
    const [orderRows] = await db.query(orderQuery, [id]);

    if (orderRows.length === 0) return null;

    const order = orderRows[0];

    // Get order items
    const itemsQuery = `
      SELECT oi.*, p.name, p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `;
    const [items] = await db.query(itemsQuery, [id]);
    order.items = items;

    return order;
  }

  /**
   * Get all orders for a user
   */
  static async getUserOrders(userId) {
    const query = 'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC';
    const [rows] = await db.query(query, [userId]);

    // Get items for each order
    for (const order of rows) {
      const itemsQuery = `
        SELECT oi.*, p.name, p.image_url
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `;
      const [items] = await db.query(itemsQuery, [order.id]);
      order.items = items;
    }

    return rows;
  }

  /**
   * Get all orders (admin only)
   */
  static async getAll() {
    const query = `
      SELECT o.*, u.full_name, u.email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `;
    const [rows] = await db.query(query);

    // Get items for each order
    for (const order of rows) {
      const itemsQuery = `
        SELECT oi.*, p.name, p.image_url
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `;
      const [items] = await db.query(itemsQuery, [order.id]);
      order.items = items;
    }

    return rows;
  }

  /**
   * Update order status (admin only)
   */
  static async updateStatus(id, status) {
    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid order status');
    }

    const query = 'UPDATE orders SET status = ? WHERE id = ?';
    const [result] = await db.query(query, [status, id]);
    return result.affectedRows > 0;
  }

  /**
   * Cancel order
   */
  static async cancel(id) {
    const query = 'UPDATE orders SET status = ? WHERE id = ?';
    const [result] = await db.query(query, ['cancelled', id]);
    return result.affectedRows > 0;
  }

  /**
   * Get order statistics (admin)
   */
  static async getStatistics() {
    const query = `
      SELECT 
        COUNT(DISTINCT id) as total_orders,
        SUM(total_amount) as total_revenue,
        AVG(total_amount) as average_order_value
      FROM orders
      WHERE status != 'cancelled'
    `;
    const [rows] = await db.query(query);
    return rows[0];
  }
}

module.exports = Order;
