// js/cart.js - Shopping Cart Controller
document.addEventListener('DOMContentLoaded', async () => {
  if (!localStorage.getItem('token')) {
    showCheckoutButton(false);
    return;
  }
  showCheckoutButton(true);
  await loadCartItems();
});

async function loadCartItems() {
  try {
    const response = await getCart();

    if (response.success) {
      if (response.items.length === 0) {
        showEmptyCart();
      } else {
        displayCartItems(response.items);
        updateCartSummary(response.total);
      }
    } else {
      document.getElementById('cartItems').innerHTML = '<p class="error">Failed to load cart</p>';
    }
  } catch (error) {
    console.error('Error loading cart:', error);
  }
}

function displayCartItems(items) {
  const cartItemsDiv = document.getElementById('cartItems');
  document.getElementById('emptyCart').style.display = 'none';
  cartItemsDiv.style.display = 'block';

  cartItemsDiv.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image_url}" alt="${item.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/120?text=No+Image';">
      </div>
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p class="price">$${(Number(item.price) || 0).toFixed(2)}</p>
      </div>
      <div class="cart-item-quantity">
        <button onclick="updateQuantity(${item.product_id}, ${item.quantity - 1})">-</button>
        <input type="number" value="${item.quantity}" readonly>
        <button onclick="updateQuantity(${item.product_id}, ${item.quantity + 1}, ${item.stock})">+</button>
      </div>
      <div class="cart-item-total">
        $${(item.quantity * (Number(item.price) || 0)).toFixed(2)}
      </div>
      <button onclick="removeItem(${item.product_id})" class="cart-item-remove">Remove</button>
    </div>
  `).join('');
}

function showEmptyCart() {
  document.getElementById('cartItems').style.display = 'none';
  document.getElementById('emptyCart').style.display = 'block';
  document.getElementById('checkoutBtn').style.display = 'none';
  document.getElementById('loginBtn').style.display = 'none';

  document.getElementById('subtotal').textContent = '$0.00';
  document.getElementById('tax').textContent = '$0.00';
  document.getElementById('total').textContent = '$0.00';
}

function updateCartSummary(total) {
  const subtotal = Number(total) || 0;
  const tax = subtotal * 0.1; // 10% tax
  const grandTotal = subtotal + tax;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('total').textContent = `$${grandTotal.toFixed(2)}`;
}

async function updateQuantity(productId, newQuantity, maxStock = null) {
  if (newQuantity <= 0) {
    removeItem(productId);
    return;
  }

  if (maxStock && newQuantity > maxStock) {
    alert(`Only ${maxStock} items available`);
    return;
  }

  try {
    const response = await updateCart(productId, newQuantity);

    if (response.success) {
      await loadCartItems();
    } else {
      alert(response.message || 'Error updating cart');
    }
  } catch (error) {
    console.error('Error updating cart:', error);
  }
}

async function removeItem(productId) {
  if (confirm('Are you sure you want to remove this item?')) {
    try {
      const response = await removeFromCart(productId);

      if (response.success) {
        await loadCartItems();
      } else {
        alert(response.message || 'Error removing item');
      }
    } catch (error) {
      console.error('Error removing item:', error);
    }
  }
}

function goToCheckout() {
  window.location.href = 'checkout.html';
}

function redirectToLogin() {
  window.location.href = 'login.html';
}

function showCheckoutButton(isLoggedIn) {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const loginBtn = document.getElementById('loginBtn');

  if (isLoggedIn) {
    checkoutBtn.style.display = 'block';
    loginBtn.style.display = 'none';
  } else {
    checkoutBtn.style.display = 'none';
    loginBtn.style.display = 'block';
  }
}
