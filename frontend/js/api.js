// js/api.js - API Communication Module
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Generic API request handler
 */
async function apiRequest(endpoint, method = 'GET', data = null) {
  try {
    const token = localStorage.getItem('token');
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const result = await response.json();

    // Handle unauthorized (token expired)
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = 'login.html';
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      message: 'Network error: ' + error.message
    };
  }
}

// ============================================
// Authentication APIs
// ============================================

async function registerUser(userData) {
  return apiRequest('/auth/register', 'POST', userData);
}

async function loginUser(email, password) {
  return apiRequest('/auth/login', 'POST', { email, password });
}

async function adminLogin(email, password) {
  return apiRequest('/auth/admin-login', 'POST', { email, password });
}

async function getCurrentUser() {
  return apiRequest('/auth/me', 'GET');
}

// ============================================
// Product APIs
// ============================================

async function getAllProducts(filters = {}) {
  let query = '';
  if (filters.category) query += `?category=${filters.category}`;
  if (filters.search) query += (query ? '&' : '?') + `search=${filters.search}`;
  
  return apiRequest(`/products${query}`, 'GET');
}

async function getProductById(id) {
  return apiRequest(`/products/${id}`, 'GET');
}

async function getCategories() {
  return apiRequest('/products/categories', 'GET');
}

async function createProduct(productData) {
  return apiRequest('/products', 'POST', productData);
}

async function updateProduct(id, productData) {
  return apiRequest(`/products/${id}`, 'PUT', productData);
}

async function deleteProduct(id) {
  return apiRequest(`/products/${id}`, 'DELETE');
}

// ============================================
// Cart APIs
// ============================================

async function getCart() {
  return apiRequest('/cart', 'GET');
}

async function addToCart(productId, quantity) {
  return apiRequest('/cart/add', 'POST', { product_id: productId, quantity });
}

async function updateCart(productId, quantity) {
  return apiRequest('/cart/update', 'PUT', { product_id: productId, quantity });
}

async function removeFromCart(productId) {
  return apiRequest(`/cart/remove/${productId}`, 'DELETE');
}

async function clearCart() {
  return apiRequest('/cart/clear', 'DELETE');
}

async function getCartCount() {
  return apiRequest('/cart/count', 'GET');
}

// ============================================
// Order APIs
// ============================================

async function checkout(shippingAddress) {
  return apiRequest('/orders/checkout', 'POST', { shipping_address: shippingAddress });
}

async function getOrderById(id) {
  return apiRequest(`/orders/${id}`, 'GET');
}

async function getUserOrders() {
  return apiRequest('/orders', 'GET');
}

async function getAllOrders() {
  return apiRequest('/orders/admin/all', 'GET');
}

async function updateOrderStatus(id, status) {
  return apiRequest(`/orders/admin/${id}/status`, 'PUT', { status });
}

async function cancelOrder(id) {
  return apiRequest(`/orders/${id}/cancel`, 'POST');
}

async function getOrderStatistics() {
  return apiRequest('/orders/admin/statistics', 'GET');
}
