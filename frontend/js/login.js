// js/login.js - Login Page Controller
let isAdminMode = false;

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      let response;
      if (isAdminMode) {
        response = await adminLogin(email, password);
      } else {
        response = await loginUser(email, password);
      }

      const errorDiv = document.getElementById('errorMessage');
      const successDiv = document.getElementById('successMessage');

      if (response.success) {
        // Store token and user info
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Show success message
        successDiv.textContent = 'Login successful! Redirecting...';
        successDiv.style.display = 'block';

        // Redirect
        setTimeout(() => {
          if (isAdminMode) {
            window.location.href = 'admin-dashboard.html';
          } else {
            window.location.href = 'index.html';
          }
        }, 1500);
      } else {
        errorDiv.textContent = response.message || 'Login failed';
        errorDiv.style.display = 'block';
      }
    } catch (error) {
      console.error('Login error:', error);
      document.getElementById('errorMessage').textContent = 'An error occurred during login';
      document.getElementById('errorMessage').style.display = 'block';
    }
  });
}

function toggleAdminMode() {
  isAdminMode = !isAdminMode;
  const title = document.querySelector('h1');
  const btn = document.getElementById('adminLoginBtn');
  const form = document.getElementById('loginForm');
  const submitButton = form.querySelector('button[type="submit"]');
  const errorDiv = document.getElementById('errorMessage');
  const successDiv = document.getElementById('successMessage');

  if (errorDiv) {
    errorDiv.style.display = 'none';
  }
  if (successDiv) {
    successDiv.style.display = 'none';
  }

  if (isAdminMode) {
    title.textContent = 'Admin Login';
    btn.textContent = 'Switch to Customer Login';
    if (submitButton) {
      submitButton.textContent = 'Login as Admin';
    }
    form.classList.add('admin-mode');
  } else {
    title.textContent = 'Login';
    btn.textContent = 'Login as Admin';
    if (submitButton) {
      submitButton.textContent = 'Login';
    }
    form.classList.remove('admin-mode');
  }
}

// Redirect if already logged in
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (token) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && user.role === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'index.html';
    }
  }
});
