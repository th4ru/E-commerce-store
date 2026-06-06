# Complete Setup Guide

## 🚀 Step-by-Step Installation

### Phase 1: Prerequisites Installation

#### Windows Users

**Install Node.js:**
1. Visit https://nodejs.org/ (LTS version recommended)
2. Download and run the installer
3. Follow installation steps
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

**Install MySQL:**
1. Download from https://dev.mysql.com/downloads/mysql/
2. Run installer and follow setup wizard
3. Choose: "Server Machine" setup type
4. Choose port 3306 (default)
5. Configure MySQL as Windows service
6. Set root password
7. Complete installation

**Install Git (Optional but recommended):**
1. Download from https://git-scm.com/
2. Install with default settings

**Install a Code Editor:**
- VS Code: https://code.visualstudio.com/
- Recommended extensions:
  - Thunder Client (API testing)
  - MySQL (database management)

---

### Phase 2: Database Setup

#### Step 1: Start MySQL Service
**Windows:**
```bash
# Open Command Prompt as Administrator
net start MySQL80
# or MySQL57 depending on your version
```

#### Step 2: Connect to MySQL
```bash
mysql -u root -p
# Enter your root password
```

#### Step 3: Create Database and Tables

1. **Option A: Using SQL Files (Recommended)**
   ```bash
   # From the backend folder
   mysql -u root -p ecommerce_db < database/schema.sql
   mysql -u root -p ecommerce_db < database/sample_data.sql
   ```

2. **Option B: Manually in MySQL Console**
   ```sql
   # Copy and paste the content from database/schema.sql
   # Then paste content from database/sample_data.sql
   ```

#### Step 4: Verify Database
```bash
mysql -u root -p
mysql> USE ecommerce_db;
mysql> SHOW TABLES;
# Should display: users, products, cart, orders, order_items
```

---

### Phase 3: Backend Server Setup

#### Step 1: Navigate to Backend Folder
```bash
cd path\to\e-commerce-store\backend
```

#### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- express - Web framework
- mysql2 - Database driver
- dotenv - Environment variables
- bcryptjs - Password hashing
- jsonwebtoken - JWT tokens
- express-validator - Input validation
- cors - Cross-origin requests

#### Step 3: Create Environment File
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

#### Step 4: Edit .env File
Open `.env` and update with your credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecommerce_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d
```

⚠️ **Important:** Change `JWT_SECRET` to something random and secure in production!

#### Step 5: Test Database Connection
```bash
npm start
```

Look for message: ✓ Database connected successfully

If you see errors:
- Check MySQL is running
- Verify credentials in .env
- Ensure database exists

#### Step 6: Stop Server
Press `Ctrl + C`

---

### Phase 4: Frontend Setup

#### Step 1: Navigate to Frontend Folder
```bash
cd path\to\e-commerce-store\frontend
```

#### Step 2: No Installation Needed!
Frontend is pure HTML, CSS, and JavaScript. No npm install required.

#### Step 3: Verify API Configuration
Open `frontend/js/api.js` and check:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

If your backend runs on different port, update this line.

---

### Phase 5: Running the Application

#### Terminal 1: Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
╔════════════════════════════════════════╗
║   E-Commerce Store API Server Started   ║
╚════════════════════════════════════════╝

  Server: http://localhost:5000
  Environment: development
```

**Keep this terminal open!**

#### Terminal 2: Start Frontend Server

Option 1: Using Python
```bash
cd frontend
python -m http.server 8000
```

Option 2: Using Node.js
```bash
# Install globally (one time)
npm install -g http-server

cd frontend
http-server
```

Option 3: Using VS Code
- Open the frontend folder in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

#### Step 3: Open in Browser

Navigate to:
- **Frontend:** http://localhost:8000 (or port shown in terminal)
- **API Health Check:** http://localhost:5000/api/health

---

## 🧪 Testing the Setup

### Test 1: API Connection
```bash
# Open browser or use curl
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test 2: User Registration
Open browser → http://localhost:8000/pages/register.html
```
Full Name: Test User
Email: testuser@example.com
Password: TestPass123
Confirm: TestPass123
```
Click "Create Account"

✅ Should redirect to home page

### Test 3: User Login
Open http://localhost:8000/pages/login.html
```
Email: testuser@example.com
Password: TestPass123
```
Click "Login"

✅ Should show "Test User" in navigation bar

### Test 4: Browse Products
Go to http://localhost:8000/pages/index.html
```
- Products should load
- Try searching for products
- Try filtering by category
```

### Test 5: Add to Cart
```
- Click "Add to Cart" on any product
- Click on cart icon
- Should see product in cart
```

### Test 6: Checkout
```
- Go to cart
- Click "Proceed to Checkout"
- Enter shipping address
- Click "Place Order"
- Should see order confirmation
```

### Test 7: Admin Panel
Go to http://localhost:8000/pages/login.html
```
Email: admin@ecommerce.com
Password: password123
Click "Login as Admin"
```
Then go to http://localhost:8000/pages/admin-dashboard.html

✅ Should see admin panel with products and orders

---

## 📊 Sample Data Included

### Users
```
Customer 1: john@example.com / password123
Customer 2: jane@example.com / password123
Customer 3: mike@example.com / password123
Admin: admin@ecommerce.com / password123
```

### Products
- 24 sample products across 4 categories
- Electronics, Clothing, Books, Home & Kitchen
- Each with name, description, price, stock, and image URL

### Orders
- 2 sample orders with order items
- Ready for testing order history

---

## 🔧 Common Issues & Solutions

### Issue 1: "Port 5000 already in use"
```bash
# Change port in .env:
PORT=5001

# Or kill the process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue 2: "Database connection error"
```
✗ Database Connection Error: connect ECONNREFUSED 127.0.0.1:3306

Solutions:
1. Verify MySQL is running
2. Check database credentials in .env
3. Ensure database 'ecommerce_db' exists
4. Reset MySQL connection
```

### Issue 3: "Cannot find module 'express'"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: "CORS error" when calling API
```
Access to XMLHttpRequest blocked by CORS policy

Solutions:
1. Ensure backend is running on http://localhost:5000
2. Check API_BASE_URL in frontend/js/api.js
3. Verify CORS is enabled in server.js
```

### Issue 5: "JWT token invalid or expired"
```
Solutions:
1. Clear browser localStorage
2. Log out and log back in
3. Check JWT_SECRET in .env matches
4. Verify token expiry setting
```

---

## 📱 Accessing from Other Devices

### From Another Computer on Same Network

1. **Find Your IP Address**
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` (look for inet)
   - Example: `192.168.1.100`

2. **Update Frontend API URL**
   - Edit `frontend/js/api.js`
   - Change `localhost` to your IP:
   ```javascript
   const API_BASE_URL = 'http://192.168.1.100:5000/api';
   ```

3. **Access from Other Device**
   - Open: `http://192.168.1.100:8000`

---

## 🔐 Security Checklist for Production

Before deploying to production:

- [ ] Change `JWT_SECRET` to a secure random string
- [ ] Change `JWT_EXPIRY` if needed
- [ ] Set `NODE_ENV=production`
- [ ] Use HTTPS instead of HTTP
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Use environment-specific configurations
- [ ] Enable HTTPS-only cookies
- [ ] Implement user activity logging
- [ ] Set up automated backups for MySQL
- [ ] Remove sample data
- [ ] Enable proper error logging
- [ ] Use production-grade database host
- [ ] Implement API request throttling
- [ ] Add security headers

---

## 📦 Deployment Options

### Backend Deployment
- Heroku
- AWS EC2
- DigitalOcean
- Google Cloud
- Azure

### Frontend Deployment
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Surge.sh

### Database
- AWS RDS
- Google Cloud SQL
- DigitalOcean Managed Database
- Scaleway
- Amazon RDS

---

## 🛠️ Development Tips

### Useful VS Code Extensions
- Thunder Client (API testing)
- MySQL (database browsing)
- ES7+ React/Redux snippets
- Prettier (code formatter)
- REST Client

### Debugging
```javascript
// Server-side
console.log('Debug message:', variable);

// Client-side
console.log('Debug message:', variable);
```

### Testing API Endpoints
1. Use Thunder Client in VS Code
2. Use Postman
3. Use cURL in terminal
4. Use browser DevTools Network tab

---

## 📚 Additional Resources

### Learning Resources
- Node.js Documentation: https://nodejs.org/docs/
- Express.js Guide: https://expressjs.com/
- MySQL Documentation: https://dev.mysql.com/doc/
- JavaScript MDN: https://developer.mozilla.org/en-US/

### Tools
- VS Code: https://code.visualstudio.com/
- Postman: https://www.postman.com/
- MySQL Workbench: https://www.mysql.com/products/workbench/
- Git: https://git-scm.com/

---

## ✅ Verification Checklist

After installation, verify:

- [ ] Node.js and npm installed
- [ ] MySQL installed and running
- [ ] Database created with tables
- [ ] Backend dependencies installed
- [ ] .env file created and configured
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Can access http://localhost:8000
- [ ] API health check responds
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can browse products
- [ ] Can add items to cart
- [ ] Can checkout and place order
- [ ] Can login as admin
- [ ] Admin dashboard loads

---

## 🎉 You're Ready!

Congratulations! Your e-commerce store is now set up and running locally.

### Next Steps:
1. Explore the application
2. Test all features
3. Customize products and content
4. Add your own branding
5. Deploy to production when ready

### Support:
- Check API_DOCUMENTATION.md for endpoint details
- Review code comments for understanding
- Check console for error messages
- Test thoroughly before production

---

**Happy Coding! 🚀**

Last Updated: 2024
Version: 1.0.0
