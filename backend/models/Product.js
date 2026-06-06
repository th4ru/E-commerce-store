// models/Product.js - Product Model
const db = require('../config/database');

class Product {
  /**
   * Create a new product (admin only)
   */
  static async create(productData) {
    const { name, description, price, stock, category, image_url } = productData;
    const query = 'INSERT INTO products (name, description, price, stock, category, image_url, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())';
    const [result] = await db.query(query, [name, description, price, stock, category, image_url]);
    return result.insertId;
  }

  /**
   * Get product by ID
   */
  static async getById(id) {
    const query = 'SELECT * FROM products WHERE id = ?';
    const [rows] = await db.query(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  /**
   * Get all products with optional filtering
   */
  static async getAll(filters = {}) {
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    // Filter by category if provided
    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    // Filter by search term
    if (filters.search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    query += ' ORDER BY created_at DESC';

    // Add limit for pagination if provided
    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(filters.limit);
    }

    const [rows] = await db.query(query, params);
    return rows;
  }

  /**
   * Get all categories
   */
  static async getCategories() {
    const query = 'SELECT DISTINCT category FROM products ORDER BY category';
    const [rows] = await db.query(query);
    return rows.map(row => row.category);
  }

  /**
   * Update product (admin only)
   */
  static async update(id, productData) {
    const { name, description, price, stock, category, image_url } = productData;
    const query = 'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category = ?, image_url = ? WHERE id = ?';
    const [result] = await db.query(query, [name, description, price, stock, category, image_url, id]);
    return result.affectedRows > 0;
  }

  /**
   * Update product stock
   */
  static async updateStock(id, quantity) {
    const query = 'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?';
    const [result] = await db.query(query, [quantity, id, quantity]);
    return result.affectedRows > 0;
  }

  /**
   * Delete product (admin only)
   */
  static async delete(id) {
    const query = 'DELETE FROM products WHERE id = ?';
    const [result] = await db.query(query, [id]);
    return result.affectedRows > 0;
  }

  /**
   * Check if product exists
   */
  static async exists(id) {
    const query = 'SELECT id FROM products WHERE id = ?';
    const [rows] = await db.query(query, [id]);
    return rows.length > 0;
  }

  /**
   * Get product count by category
   */
  static async getCountByCategory(category) {
    const query = 'SELECT COUNT(*) as count FROM products WHERE category = ?';
    const [rows] = await db.query(query, [category]);
    return rows[0].count;
  }
}

module.exports = Product;
