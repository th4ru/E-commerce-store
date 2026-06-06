// database.js - MySQL Database Configuration
const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool for better performance
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecommerce_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Get promise-based connection pool
const promisePool = pool.promise();

// Test the database connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database Connection Error:', err.message);
  } else {
    console.log('✓ Database connected successfully');
    connection.release();
  }
});

module.exports = promisePool;
