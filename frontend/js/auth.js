// js/auth.js - Authentication Management
function updateAuthUI() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const authNav = document.getElementById('authNav');
  const userNav = document.getElementById('userNav');
  const adminNav = document.getElementById('adminNav');

  if (token && user) {
    // User is logged in
    if (authNav) authNav.style.display = 'none';
    if (userNav) {
      userNav.style.display = 'block';
      const userName = userNav.querySelector('#userName');
      if (userName) userName.textContent = user.full_name || 'User';
    }
    if (adminNav && user.role === 'admin') {
      adminNav.style.display = 'block';
    }
  } else {
    // User is logged out
    if (authNav) authNav.style.display = 'block';
    if (userNav) userNav.style.display = 'none';
    if (adminNav) adminNav.style.display = 'none';
  }

  updateCartCount();
}

async function updateCartCount() {
  const token = localStorage.getItem('token');
  const cartCount = document.getElementById('cartCount');

  if (!token || !cartCount) return;

  try {
    const response = await getCartCount();
    if (response.success) {
      cartCount.textContent = response.count || 0;
    }
  } catch (error) {
    console.error('Error updating cart count:', error);
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  updateAuthUI();
  window.location.href = 'index.html';
}

function requireAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user || user.role !== 'admin') {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// Update auth UI when page loads
document.addEventListener('DOMContentLoaded', updateAuthUI);
