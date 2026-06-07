// js/order-history.js - Order History Page Controller
document.addEventListener('DOMContentLoaded', async () => {
  if (!requireAuth()) return;
  await loadUserOrders();
});

async function loadUserOrders() {
  try {
    const response = await getUserOrders();
    const ordersList = document.getElementById('ordersList');
    const emptyOrders = document.getElementById('emptyOrders');

    if (!response.success) {
      ordersList.innerHTML = `<div class="error-message">${response.message || 'Unable to load your orders at this time.'}</div>`;
      return;
    }

    if (response.orders && response.orders.length > 0) {
      ordersList.style.display = 'block';
      emptyOrders.style.display = 'none';
      displayOrders(response.orders);
    } else {
      ordersList.style.display = 'none';
      emptyOrders.style.display = 'block';
    }
  } catch (error) {
    console.error('Error loading orders:', error);
    document.getElementById('ordersList').innerHTML = `<div class="error-message">Error loading orders. Please try again later.</div>`;
  }
}

function displayOrders(orders) {
  const container = document.getElementById('ordersList');

  container.innerHTML = orders.map(order => {
    const totalAmount = Number(order.total_amount) || 0;
    const itemCount = Array.isArray(order.items) ? order.items.length : 0;
    const status = order.status || 'pending';

    return `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Order #${order.id}</div>
        <div class="order-status">
          <span class="status-badge status-${status}">${status.toUpperCase()}</span>
        </div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="label">Date:</span>
          <span class="value">${new Date(order.created_at).toLocaleDateString()}</span>
        </div>
        <div class="detail-row">
          <span class="label">Total:</span>
          <span class="value">$${totalAmount.toFixed(2)}</span>
        </div>
        <div class="detail-row">
          <span class="label">Items:</span>
          <span class="value">${itemCount} item(s)</span>
        </div>
      </div>
      <div class="order-actions">
        <button onclick="viewOrderDetails(${order.id})" class="btn btn-secondary">View Details</button>
        ${status === 'pending' || status === 'confirmed' ? `
          <button onclick="cancelUserOrder(${order.id})" class="btn btn-outline">Cancel Order</button>
        ` : ''}
      </div>
    </div>
  `;
  }).join('');
}

async function viewOrderDetails(orderId) {
  try {
    const response = await getOrderById(orderId);

    if (response.success && response.order) {
      displayOrderDetail(response.order);
      document.getElementById('orderDetailModal').style.display = 'flex';
    }
  } catch (error) {
    console.error('Error loading order details:', error);
  }
}

function displayOrderDetail(order) {
  const container = document.getElementById('orderDetail');
  const items = Array.isArray(order.items) ? order.items : [];

  const itemsHtml = items.map(item => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return `
    <div class="detail-item">
      <div class="item-image">
        <img src="${item.image_url}" alt="${item.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/120?text=No+Image';">
      </div>
      <div class="item-info">
        <h4>${item.name}</h4>
        <p>Quantity: ${quantity} x $${price.toFixed(2)}</p>
      </div>
      <div class="item-total">
        $${(quantity * price).toFixed(2)}
      </div>
    </div>
  `;
  }).join('');

  const totalAmount = Number(order.total_amount) || 0;
  const status = order.status || 'pending';

  container.innerHTML = `
    <div class="order-detail-content">
      <div class="detail-section">
        <h3>Order Information</h3>
        <div class="detail-row">
          <span class="label">Order ID:</span>
          <span class="value">#${order.id}</span>
        </div>
        <div class="detail-row">
          <span class="label">Status:</span>
          <span class="value"><strong class="status-${status}">${status.toUpperCase()}</strong></span>
        </div>
        <div class="detail-row">
          <span class="label">Order Date:</span>
          <span class="value">${new Date(order.created_at).toLocaleString()}</span>
        </div>
      </div>

      <div class="detail-section">
        <h3>Shipping Address</h3>
        <p>${order.shipping_address || 'Not provided'}</p>
      </div>

      <div class="detail-section">
        <h3>Order Items</h3>
        ${itemsHtml}
      </div>

      <div class="detail-section">
        <h3>Order Total</h3>
        <div class="detail-row">
          <span class="label">Total Amount:</span>
          <span class="value"><strong>$${totalAmount.toFixed(2)}</strong></span>
        </div>
      </div>
    </div>
  `;
}

function closeOrderDetails() {
  document.getElementById('orderDetailModal').style.display = 'none';
}

async function cancelUserOrder(orderId) {
  if (!confirm('Are you sure you want to cancel this order?')) {
    return;
  }

  try {
    const response = await cancelOrder(orderId);

    if (response.success) {
      alert('Order cancelled successfully');
      await loadUserOrders();
    } else {
      alert(response.message || 'Error cancelling order');
    }
  } catch (error) {
    console.error('Error cancelling order:', error);
  }
}
