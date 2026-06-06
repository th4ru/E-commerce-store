# E-Commerce Store Application

A full-stack e-commerce application built with Node.js, Express, MySQL, HTML, CSS, and JavaScript. This project includes complete functionality for user authentication, product management, shopping cart, order processing, and admin features.

## 🎯 Features

### User Features
- ✅ User registration and authentication (JWT-based)
- ✅ Secure password hashing with bcrypt
- ✅ User profile management
- ✅ Browse products with search and filtering
- ✅ Product details view
- ✅ Shopping cart management
- ✅ Checkout and order placement
- ✅ Order history tracking
- ✅ Order status updates

### Admin Features
- ✅ Admin login
- ✅ Product management (Create, Read, Update, Delete)
- ✅ Order management and status updates
- ✅ Business statistics dashboard
- ✅ Inventory management

### Technical Features
- ✅ RESTful API architecture
- ✅ MVC pattern implementation
- ✅ Input validation and error handling
- ✅ CORS support
- ✅ Environment variable configuration
- ✅ Responsive UI design
- ✅ Mobile-friendly layout

## 📋 Technologies

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Password:** bcryptjs
- **Validation:** express-validator
- **CORS:** cors

### Frontend
- **HTML5**
- **CSS3** (with modern features like Grid and Flexbox)
- **Vanilla JavaScript** (ES6+)
- **Responsive Design**

## 📁 Project Structure

```
e-commerce-store/
├── backend/
│   ├── config/
│   │   └── database.js           # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── productController.js  # Product management
│   │   ├── cartController.js     # Shopping cart logic
│   │   └── orderController.js    # Order processing
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── validation.js         # Input validation
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Product.js            # Product model
│   │   ├── Cart.js               # Cart model
│   │   └── Order.js              # Order model
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── productRoutes.js      # Product endpoints
│   │   ├── cartRoutes.js         # Cart endpoints
│   │   └── orderRoutes.js        # Order endpoints
│   ├── database/
│   │   ├── schema.sql            # Database tables
│   │   └── sample_data.sql       # Sample data
│   ├── server.js                 # Main server file
│   ├── package.json              # Dependencies
│   └── .env.example              # Environment template
└── frontend/
    ├── pages/
    │   ├── index.html            # Home page
    │   ├── product-details.html  # Product details
    │   ├── login.html            # Login page
    │   ├── register.html         # Registration page
    │   ├── cart.html             # Shopping cart
    │   ├── checkout.html         # Checkout page
    │   ├── order-history.html    # Order history
    │   └── admin-dashboard.html  # Admin panel
    ├── css/
    │   └── styles.css            # Styles
    ├── js/
    │   ├── api.js                # API communication
    │   ├── auth.js               # Auth management
    │   ├── home.js               # Home page logic
    │   ├── product-details.js    # Product details logic
    │   ├── login.js              # Login logic
    │   ├── register.js           # Registration logic
    │   ├── cart.js               # Cart logic
    │   ├── checkout.js           # Checkout logic
    │   ├── order-history.js      # Order history logic
    │   └── admin.js              # Admin dashboard logic
    └── images/                   # Image assets
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup MySQL Database**
   ```bash
   # Open MySQL and run:
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/sample_data.sql
   ```

4. **Configure environment variables**
   ```bash
   # Copy .env.example to .env
   cp .env.example .env
   
   # Edit .env with your database credentials
   ```

5. **Example .env file**
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_db
   DB_PORT=3306
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRY=7d
   ```

6. **Start the server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

The backend server will start on `http://localhost:5000`

### Frontend Setup

1. **Open frontend folder**
   ```bash
   cd frontend
   ```

2. **Update API Base URL** (if needed)
   Edit `frontend/js/api.js` and update `API_BASE_URL` if your backend runs on a different URL

3. **Start a local server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (install http-server globally first)
   npm install -g http-server
   http-server
   
   # Using VS Code Live Server extension
   # Right-click on index.html -> Open with Live Server
   ```

4. **Access the application**
   - Open your browser and navigate to `http://localhost:8000` (or the port shown)

## 🗄️ Database Schema

### Users Table
```sql
- id: INT (Primary Key, Auto Increment)
- full_name: VARCHAR(100)
- email: VARCHAR(100) UNIQUE
- password: VARCHAR(255) (hashed)
- role: ENUM('customer', 'admin')
- created_at: TIMESTAMP
```

### Products Table
```sql
- id: INT (Primary Key, Auto Increment)
- name: VARCHAR(200)
- description: TEXT
- price: DECIMAL(10, 2)
- stock: INT
- category: VARCHAR(100)
- image_url: VARCHAR(500)
- created_at: TIMESTAMP
```

### Cart Table
```sql
- id: INT (Primary Key)
- user_id: INT (Foreign Key)
- product_id: INT (Foreign Key)
- quantity: INT
- Unique constraint on (user_id, product_id)
```

### Orders Table
```sql
- id: INT (Primary Key, Auto Increment)
- user_id: INT (Foreign Key)
- total_amount: DECIMAL(12, 2)
- shipping_address: TEXT
- status: ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')
- created_at: TIMESTAMP
```

### Order_Items Table
```sql
- id: INT (Primary Key, Auto Increment)
- order_id: INT (Foreign Key)
- product_id: INT (Foreign Key)
- quantity: INT
- price: DECIMAL(10, 2)
```

## 🔐 Authentication

### JWT Implementation
- Tokens are stored in localStorage on the client
- Tokens are sent with each API request in the `Authorization` header
- Token format: `Bearer <token>`
- Token expiration: 7 days (configurable)

### Bcrypt Password Security
- Passwords are hashed with 10 salt rounds
- Original passwords never stored in database

### Sample Credentials

**Customer Account:**
- Email: `john@example.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@ecommerce.com`
- Password: `password123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/admin-login` - Admin login
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout (protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories` - Get all categories
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `GET /api/cart/count` - Get cart item count (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/update` - Update cart item quantity (protected)
- `DELETE /api/cart/remove/:product_id` - Remove item (protected)
- `DELETE /api/cart/clear` - Clear entire cart (protected)

### Orders
- `POST /api/orders/checkout` - Place order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `POST /api/orders/:id/cancel` - Cancel order (protected)
- `GET /api/orders/admin/all` - Get all orders (admin only)
- `PUT /api/orders/admin/:id/status` - Update order status (admin only)
- `GET /api/orders/admin/statistics` - Get statistics (admin only)

## 🎨 UI/UX Features

- **Responsive Navigation:** Mobile-friendly navigation bar with cart count
- **Product Display:** Grid layout with hover effects and image preview
- **Search & Filter:** Filter products by category and search by name
- **Authentication Pages:** Clean and intuitive login/registration forms
- **Shopping Cart:** Easy-to-use cart with quantity adjustment
- **Checkout:** Multi-step checkout process with order summary
- **Order Tracking:** View order history and status updates
- **Admin Dashboard:** Comprehensive dashboard for product and order management
- **Mobile Optimization:** Fully responsive design for all devices

## 🧪 Testing the Application

### Test Scenarios

1. **User Registration & Login**
   - Register a new account
   - Login with credentials
   - Verify token storage

2. **Product Browsing**
   - View all products
   - Search products
   - Filter by category
   - View product details

3. **Shopping Cart**
   - Add products to cart
   - Update quantities
   - Remove items
   - Clear cart

4. **Checkout & Orders**
   - Place an order
   - View order confirmation
   - Check order history
   - Cancel orders

5. **Admin Features**
   - Login as admin
   - Add/edit/delete products
   - View all orders
   - Update order status
   - View statistics

## ⚙️ Configuration

### Environment Variables
```
DB_HOST          - MySQL host (default: localhost)
DB_USER          - MySQL user (default: root)
DB_PASSWORD      - MySQL password (required)
DB_NAME          - Database name (default: ecommerce_db)
DB_PORT          - MySQL port (default: 3306)
PORT             - Backend server port (default: 5000)
NODE_ENV         - Environment (development/production)
JWT_SECRET       - Secret for JWT signing (required)
JWT_EXPIRY       - Token expiration time (default: 7d)
```

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Change port in .env file or use:
PORT=5001 npm run dev
```

**Database Connection Error**
- Check MySQL is running
- Verify credentials in .env
- Ensure database exists

**CORS Error**
- Backend CORS is enabled by default
- Check API_BASE_URL in frontend/js/api.js

**Cannot Login**
- Verify email/password are correct
- Check JWT_SECRET in .env
- Clear browser localStorage and try again

## 📊 Sample Data

The application includes sample data with:
- 4 users (1 admin, 3 customers)
- 24 products across 4 categories:
  - Electronics
  - Clothing
  - Books
  - Home & Kitchen
- 2 sample orders

## 🚢 Deployment

### Backend Deployment (Example: Heroku)
1. Create Heroku app
2. Add MySQL database
3. Set environment variables
4. Deploy from Git

### Frontend Deployment (Example: Netlify)
1. Build frontend (simple static files)
2. Deploy to Netlify/GitHub Pages
3. Update API_BASE_URL for production

## 📝 Code Standards

- Proper error handling with try-catch
- Input validation on frontend and backend
- RESTful API conventions
- Well-commented code
- MVC architecture separation
- Security best practices

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

E-Commerce Store Application v1.0.0

## 📞 Support

For issues or questions, please refer to the documentation or check the API endpoints.

---

**Happy Coding! 🚀**
