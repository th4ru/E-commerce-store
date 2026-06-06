// models/User.js - User Model
const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  /**
   * Create a new user in the database
   */
  static async create(userData) {
    const { full_name, email, password, role = 'customer' } = userData;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = 'INSERT INTO users (full_name, email, password, role, created_at) VALUES (?, ?, ?, ?, NOW())';
    const [result] = await db.query(query, [full_name, email, hashedPassword, role]);

    return result.insertId;
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.query(query, [email]);
    return rows.length > 0 ? rows[0] : null;
  }

  /**
   * Find user by ID
   */
  static async findById(id) {
    const query = 'SELECT id, full_name, email, role, created_at FROM users WHERE id = ?';
    const [rows] = await db.query(query, [id]);
    return rows.length > 0 ? rows[0] : null;
  }

  /**
   * Get all users (admin only)
   */
  static async getAll() {
    const query = 'SELECT id, full_name, email, role, created_at FROM users ORDER BY created_at DESC';
    const [rows] = await db.query(query);
    return rows;
  }

  /**
   * Update user information
   */
  static async update(id, userData) {
    const { full_name, email } = userData;
    const query = 'UPDATE users SET full_name = ?, email = ? WHERE id = ?';
    const [result] = await db.query(query, [full_name, email, id]);
    return result.affectedRows > 0;
  }

  /**
   * Verify password
   */
  static async verifyPassword(inputPassword, hashedPassword) {
    return await bcrypt.compare(inputPassword, hashedPassword);
  }

  /**
   * Check if email already exists
   */
  static async emailExists(email) {
    const query = 'SELECT id FROM users WHERE email = ?';
    const [rows] = await db.query(query, [email]);
    return rows.length > 0;
  }

  /**
   * Delete user (admin only)
   */
  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await db.query(query, [id]);
    return result.affectedRows > 0;
  }
}

module.exports = User;
