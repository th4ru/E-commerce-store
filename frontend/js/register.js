// js/register.js - Registration Page Controller
const registerForm = document.getElementById('registerForm');

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const full_name = document.getElementById('full_name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirm_password = document.getElementById('confirm_password').value;

    // Validate passwords match
    if (password !== confirm_password) {
      document.getElementById('errorMessage').textContent = 'Passwords do not match';
      document.getElementById('errorMessage').style.display = 'block';
      return;
    }

    try {
      const response = await registerUser({
        full_name,
        email,
        password,
        confirm_password
      });

      const errorDiv = document.getElementById('errorMessage');
      const successDiv = document.getElementById('successMessage');

      if (response.success) {
        // Store token and user info
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Show success message
        successDiv.textContent = 'Registration successful! Redirecting...';
        successDiv.style.display = 'block';

        // Redirect
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      } else {
        errorDiv.textContent = response.message || 'Registration failed';
        errorDiv.style.display = 'block';
      }
    } catch (error) {
      console.error('Registration error:', error);
      document.getElementById('errorMessage').textContent = 'An error occurred during registration';
      document.getElementById('errorMessage').style.display = 'block';
    }
  });
}

// Redirect if already logged in
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (token) {
    window.location.href = 'index.html';
  }
});
