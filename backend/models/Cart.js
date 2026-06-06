// models/Cart.js - Shopping Cart Model
const db = require('../config/database');

class Cart {
  /**
   * Add product to cart
   */
  static async addItem(userId, productId, quantity) {
    // Check if item already exists in cart
    const checkQuery = 'SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?';
    const [rows] = await db.query(checkQuery, [userId, productId]);

    if (rows.length > 0) {
      // Update quantity if item exists
      const updateQuery = 'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?';
      await db.query(updateQuery, [quantity, userId, productId]);
      return rows[0].id;
    } else {
      // Insert new item
      const insertQuery = 'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)';
      const [result] = await db.query(insertQuery, [userId, productId, quantity]);
      return result.insertId;
    }
  }

  /**
   * Get user's cart items with product details
   */
  static async getCart(userId) {
    const query = `
      SELECT c.id, c.user_id, c.product_id, c.quantity, 
             p.name, p.price, p.image_url, p.stock
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `;
    const [rows] = await db.query(query, [userId]);
    return rows;
  }

  /**
   * Get cart item count for user
   */
  static async getCartCount(userId) {
    const query = 'SELECT SUM(quantity) as count FROM cart WHERE user_id = ?';
    const [rows] = await db.query(query, [userId]);
    return rows[0].count || 0;
  }

  /**
   * Update quantity of cart item
   */
  static async updateQuantity(userId, productId, quantity) {
    if (quantity <= 0) {
      return this.removeItem(userId, productId);
    }

    const query = 'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?';
    const [result] = await db.query(query, [quantity, userId, productId]);
    return result.affectedRows > 0;
  }

  /**
   * Remove item from cart
   */
  static async removeItem(userId, productId) {
    const query = 'DELETE FROM cart WHERE user_id = ? AND product_id = ?';
    const [result] = await db.query(query, [userId, productId]);
    return result.affectedRows > 0;
  }

  /**
   * Clear entire cart for user
   */
  static async clearCart(userId) {
    const query = 'DELETE FROM cart WHERE user_id = ?';
    const [result] = await db.query(query, [userId]);
    return result.affectedRows > 0;
  }

  /**
   * Calculate total price of cart
   */
  static async calculateTotal(userId) {
    const query = `
      SELECT SUM(c.quantity * p.price) as total
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `;
    const [rows] = await db.query(query, [userId]);
    return rows[0].total || 0;
  }
}

module.exports = Cart;
