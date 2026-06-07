-- ============================================
-- SAMPLE DATA FOR E-COMMERCE STORE
-- ============================================

USE ecommerce_db;

-- ============================================
-- Insert Sample Users
-- ============================================
-- Password for all users: password123
-- Note: In production, these would be bcrypt hashed

INSERT INTO users (full_name, email, password, role) VALUES
('Admin User', 'admin@ecommerce.com', '$2a$10$wkSbAW7ljhFyPCDnpWvGU.nct3qOtcAQftWpzMFMLat7N8gp1uBma', 'admin'),
('John Doe', 'john@example.com', '$2a$10$wkSbAW7ljhFyPCDnpWvGU.nct3qOtcAQftWpzMFMLat7N8gp1uBma', 'customer'),
('Jane Smith', 'jane@example.com', '$2a$10$wkSbAW7ljhFyPCDnpWvGU.nct3qOtcAQftWpzMFMLat7N8gp1uBma', 'customer'),
('Mike Johnson', 'mike@example.com', '$2a$10$wkSbAW7ljhFyPCDnpWvGU.nct3qOtcAQftWpzMFMLat7N8gp1uBma', 'customer');

-- ============================================
-- Insert Sample Products - Electronics
-- ============================================
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Wireless Headphones', 'Premium quality wireless headphones with noise cancellation', 79.99, 50, 'Electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'),
('USB-C Cable', 'High-speed USB-C charging and data transfer cable', 12.99, 200, 'Electronics', 'https://images.unsplash.com/photo-1578058455132-efb408fbf4d1?w=500'),
('Phone Stand', 'Adjustable phone stand for desk and work', 15.99, 100, 'Electronics', 'https://images.unsplash.com/photo-1586253408b2-b93d0a3f9fbf?w=500'),
('Portable Charger', '20000mAh portable power bank with fast charging', 34.99, 75, 'Electronics', 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500'),
('Bluetooth Speaker', 'Compact waterproof bluetooth speaker with excellent sound', 49.99, 60, 'Electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'),
('Screen Protector', 'Tempered glass screen protector for all devices', 9.99, 300, 'Electronics', 'https://images.unsplash.com/photo-1614613535308-eb5fbd8952f7?w=500');

-- ============================================
-- Insert Sample Products - Clothing
-- ============================================
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt in multiple colors', 19.99, 150, 'Clothing', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'),
('Casual Jeans', 'Classic blue jeans perfect for everyday wear', 49.99, 100, 'Clothing', 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500'),
('Running Shoes', 'Lightweight and comfortable running shoes for athletics', 79.99, 80, 'Clothing', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'),
('Wool Sweater', 'Warm and cozy wool sweater for cold weather', 59.99, 60, 'Clothing', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'),
('Summer Shorts', 'Breathable shorts perfect for summer activities', 29.99, 120, 'Clothing', 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500'),
('Leather Belt', 'Premium leather belt with quality buckle', 39.99, 90, 'Clothing', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500');

-- ============================================
-- Insert Sample Products - Books
-- ============================================
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Web Development Guide', 'Comprehensive guide to modern web development', 34.99, 45, 'Books', 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500'),
('JavaScript Mastery', 'In-depth JavaScript programming book', 44.99, 55, 'Books', 'https://images.unsplash.com/photo-1495446815901-a7297e3ffe02?w=500'),
('Design Principles', 'Essential design principles for UI/UX', 29.99, 70, 'Books', 'https://images.unsplash.com/photo-1497206365907-3ff1691d4d19?w=500'),
('Database Design', 'Complete guide to database design and optimization', 39.99, 40, 'Books', 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500'),
('Mobile App Development', 'Guide to building cross-platform mobile apps', 49.99, 35, 'Books', 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500'),
('Cloud Computing', 'Cloud architecture and best practices', 44.99, 50, 'Books', 'https://images.unsplash.com/photo-1633356122544-f134ef2944f7?w=500');

-- ============================================
-- Insert Sample Products - Home & Kitchen
-- ============================================
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Coffee Maker', 'Automatic coffee maker with timer function', 89.99, 30, 'Home & Kitchen', 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500'),
('Stainless Steel Pan', 'High-quality non-stick stainless steel cooking pan', 39.99, 60, 'Home & Kitchen', 'https://images.unsplash.com/photo-1571487299867-fbd00e6d0f37?w=500'),
('Kitchen Knife Set', 'Professional kitchen knife set with holder', 69.99, 25, 'Home & Kitchen', 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500'),
('Blender', 'Powerful blender for smoothies and cooking', 59.99, 40, 'Home & Kitchen', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500'),
('Cutting Board Set', 'Bamboo cutting boards in various sizes', 24.99, 80, 'Home & Kitchen', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500'),
('Food Storage Containers', 'Set of airtight food storage containers', 19.99, 100, 'Home & Kitchen', 'https://images.unsplash.com/photo-1584568694244-14fbbc50d688?w=500');

-- ============================================
-- Sample Order (for testing)
-- ============================================
-- Insert a sample order for John Doe
INSERT INTO orders (user_id, total_amount, shipping_address, status) VALUES
(2, 99.98, '123 Main Street, Springfield, IL 62701', 'pending'),
(2, 249.95, '456 Oak Avenue, Chicago, IL 60601', 'shipped');

-- Insert order items for the first order
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 79.99),
(1, 2, 2, 12.99);

-- Insert order items for the second order
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(2, 3, 3, 15.99),
(2, 8, 2, 49.99);

-- ============================================
-- End of Sample Data
-- ============================================

-- Display data summary
SELECT '--- Users ---' as section;
SELECT COUNT(*) as total_users FROM users;

SELECT '--- Products ---' as section;
SELECT COUNT(*) as total_products FROM products;
SELECT category, COUNT(*) as count FROM products GROUP BY category;

SELECT '--- Orders ---' as section;
SELECT COUNT(*) as total_orders FROM orders;

SELECT '--- Summary ---' as section;
SELECT 'Database setup complete!' as status;
