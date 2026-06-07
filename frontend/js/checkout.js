// js/checkout.js - Checkout Page Controller
let currentOrder = null;

document.addEventListener('DOMContentLoaded', async () => {
  if (!requireAuth()) return;

  await loadUserInfo();
  await loadOrderSummary();

  const form = document.getElementById('checkoutForm');
  if (form) {
    form.addEventListener('submit', handleCheckout);
  }
});

async function loadUserInfo() {
  try {
    const response = await getCurrentUser();

    if (response.success && response.user) {
      document.getElementById('fullName').value = response.user.full_name || '';
      document.getElementById('email').value = response.user.email || '';
    }
  } catch (error) {
    console.error('Error loading user info:', error);
  }
}

async function loadOrderSummary() {
  try {
    const response = await getCart();

    if (response.success && response.items) {
      displayOrderItems(response.items);
      updateOrderSummary(response.total);
    }
  } catch (error) {
    console.error('Error loading order summary:', error);
  }
}

function displayOrderItems(items) {
  const container = document.getElementById('orderItems');

  if (items.length === 0) {
    container.innerHTML = '<p>No items in cart</p>';
    return;
  }

  container.innerHTML = items.map(item => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return `
    <div class="order-item">
      <div class="order-item-image">
        <img src="${item.image_url}" alt="${item.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/120?text=No+Image';">
      </div>
      <div class="order-item-details">
        <h4>${item.name}</h4>
        <span class="quantity">Qty: ${quantity}</span>
      </div>
      <div class="order-item-price">
        $${(quantity * price).toFixed(2)}
      </div>
    </div>
  `;
  }).join('');
}

function updateOrderSummary(total) {
  const subtotal = Number(total) || 0;
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + tax;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('total').textContent = `$${grandTotal.toFixed(2)}`;
}

async function handleCheckout(e) {
  e.preventDefault();

  const shippingAddress = document.getElementById('shipping_address').value;

  if (!shippingAddress.trim()) {
    alert('Please enter a shipping address');
    return;
  }

  try {
    const response = await checkout(shippingAddress);

    if (response.success) {
      showOrderSuccessModal(response.orderId, response.totalAmount);
    } else {
      alert(response.message || 'Error placing order');
    }
  } catch (error) {
    console.error('Checkout error:', error);
    alert('Error placing order');
  }
}

function showOrderSuccessModal(orderId, totalAmount) {
  const modal = document.getElementById('successModal');
  const confirmation = document.getElementById('orderConfirmation');

  confirmation.textContent = `Your order #${orderId} has been placed successfully for $${totalAmount.toFixed(2)}. You will receive a confirmation email shortly.`;

  modal.style.display = 'flex';
}
