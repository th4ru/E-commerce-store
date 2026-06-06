# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

## Response Format
All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": { ... }
}
```

---

## Authentication Endpoints

### Register User
Create a new customer account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "confirm_password": "SecurePass123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

**Error Response:**
- 409: Email already registered
- 400: Validation error

---

### Login User
Authenticate user and receive JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

**Error Response:**
- 401: Invalid email or password
- 400: Validation error

---

### Admin Login
Login as admin user.

**Endpoint:** `POST /auth/admin-login`

**Request Body:**
```json
{
  "email": "admin@ecommerce.com",
  "password": "admin123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Admin login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "full_name": "Admin User",
    "email": "admin@ecommerce.com",
    "role": "admin"
  }
}
```

**Error Response:**
- 401: Invalid credentials
- 403: Not an admin user

---

### Get Current User
Get authenticated user's profile.

**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

---

### Logout
Logout user (client-side token removal recommended).

**Endpoint:** `POST /auth/logout`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Product Endpoints

### Get All Products
Retrieve all products with optional filters.

**Endpoint:** `GET /products`

**Query Parameters:**
- `category` (optional): Filter by category
- `search` (optional): Search by product name
- `limit` (optional): Limit number of results

**Example:**
```
GET /products?category=Electronics&search=headphones
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 5,
  "products": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "description": "Premium quality wireless headphones...",
      "price": 79.99,
      "stock": 50,
      "category": "Electronics",
      "image_url": "https://...",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Get Product by ID
Get detailed information about a specific product.

**Endpoint:** `GET /products/:id`

**Success Response (200):**
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "Wireless Headphones",
    "description": "Premium quality wireless headphones...",
    "price": 79.99,
    "stock": 50,
    "category": "Electronics",
    "image_url": "https://...",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

**Error Response:**
- 404: Product not found

---

### Get Categories
Get all available product categories.

**Endpoint:** `GET /products/categories`

**Success Response (200):**
```json
{
  "success": true,
  "categories": [
    "Electronics",
    "Clothing",
    "Books",
    "Home & Kitchen"
  ]
}
```

---

### Create Product (Admin Only)
Create a new product.

**Endpoint:** `POST /products`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Product description...",
  "price": 99.99,
  "stock": 100,
  "category": "Electronics",
  "image_url": "https://example.com/image.jpg"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "productId": 25
}
```

**Error Response:**
- 403: Admin privileges required
- 400: Validation error

---

### Update Product (Admin Only)
Update product information.

**Endpoint:** `PUT /products/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:** (Same as Create Product)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully"
}
```

---

### Delete Product (Admin Only)
Delete a product.

**Endpoint:** `DELETE /products/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Shopping Cart Endpoints

### Get Cart
Get current user's shopping cart.

**Endpoint:** `GET /cart`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "items": [
    {
      "id": 1,
      "user_id": 1,
      "product_id": 1,
      "quantity": 2,
      "name": "Wireless Headphones",
      "price": 79.99,
      "image_url": "https://...",
      "stock": 50
    }
  ],
  "total": 159.98,
  "count": 1
}
```

---

### Get Cart Count
Get number of items in cart.

**Endpoint:** `GET /cart/count`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 3
}
```

---

### Add to Cart
Add a product to the shopping cart.

**Endpoint:** `POST /cart/add`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "product_id": 1,
  "quantity": 2
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Product added to cart successfully",
  "cartItemId": 5
}
```

**Error Response:**
- 404: Product not found
- 400: Insufficient stock

---

### Update Cart Item
Update quantity of a cart item.

**Endpoint:** `PUT /cart/update`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "product_id": 1,
  "quantity": 5
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Cart updated successfully"
}
```

---

### Remove from Cart
Remove an item from the cart.

**Endpoint:** `DELETE /cart/remove/:product_id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Item removed from cart"
}
```

---

### Clear Cart
Remove all items from the cart.

**Endpoint:** `DELETE /cart/clear`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Cart cleared successfully"
}
```

---

## Order Endpoints

### Create Order (Checkout)
Place an order from the shopping cart.

**Endpoint:** `POST /orders/checkout`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "shipping_address": "123 Main Street, City, State 12345"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Order placed successfully",
  "orderId": 1,
  "totalAmount": 159.98
}
```

**Error Response:**
- 400: Cart is empty
- 400: Insufficient stock

---

### Get User Orders
Get all orders for authenticated user.

**Endpoint:** `GET /orders`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "orders": [
    {
      "id": 1,
      "user_id": 1,
      "total_amount": 159.98,
      "shipping_address": "123 Main Street...",
      "status": "pending",
      "created_at": "2024-01-15T10:30:00Z",
      "items": [
        {
          "id": 1,
          "order_id": 1,
          "product_id": 1,
          "quantity": 2,
          "price": 79.99,
          "name": "Wireless Headphones",
          "image_url": "https://..."
        }
      ]
    }
  ]
}
```

---

### Get Order by ID
Get details of a specific order.

**Endpoint:** `GET /orders/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "order": {
    "id": 1,
    "user_id": 1,
    "total_amount": 159.98,
    "shipping_address": "123 Main Street...",
    "status": "pending",
    "created_at": "2024-01-15T10:30:00Z",
    "items": [...]
  }
}
```

**Error Response:**
- 404: Order not found
- 403: Unauthorized (customer can only view own orders)

---

### Cancel Order
Cancel a pending or confirmed order.

**Endpoint:** `POST /orders/:id/cancel`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully"
}
```

**Error Response:**
- 404: Order not found
- 400: Cannot cancel order with current status

---

### Get All Orders (Admin Only)
Get all orders in the system.

**Endpoint:** `GET /orders/admin/all`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 5,
  "orders": [...]
}
```

---

### Update Order Status (Admin Only)
Update the status of an order.

**Endpoint:** `PUT /orders/admin/:id/status`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Valid Statuses:**
- `pending`
- `confirmed`
- `shipped`
- `delivered`
- `cancelled`

**Success Response (200):**
```json
{
  "success": true,
  "message": "Order status updated successfully"
}
```

---

### Get Order Statistics (Admin Only)
Get business statistics about orders.

**Endpoint:** `GET /orders/admin/statistics`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "statistics": {
    "total_orders": 45,
    "total_revenue": 4599.55,
    "average_order_value": 102.21
  }
}
```

---

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "param": "email",
      "msg": "Valid email is required"
    }
  ]
}
```

### HTTP Status Codes
- `200 OK` - Successful GET/PUT request
- `201 Created` - Successful POST request
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing/invalid token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource already exists
- `500 Internal Server Error` - Server error

---

## Rate Limiting & Security

- JWT tokens expire after 7 days
- Passwords are hashed with bcryptjs (10 rounds)
- CORS enabled for frontend communication
- Input validation on all endpoints
- Error messages don't reveal sensitive info

---

## Testing with cURL

### Example: Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123",
    "confirm_password": "TestPass123"
  }'
```

### Example: Get Products
```bash
curl http://localhost:5000/api/products?category=Electronics
```

### Example: Protected Request
```bash
curl -X GET http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Rate Limits
Currently no rate limiting implemented. Consider adding for production deployment.

---

Last Updated: 2024
API Version: 1.0.0
