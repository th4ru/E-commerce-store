// js/order-history.js - Order History Page Controller
document.addEventListener('DOMContentLoaded', async () => {
  if (!requireAuth()) return;
  await loadUserOrders();
});

async function loadUserOrders() {
  try {
    const response = await getUserOrders();

    if (response.success && response.orders) {
      if (response.orders.length === 0) {
        document.getElementById('ordersList').style.display = 'none';
        document.getElementById('emptyOrders').style.display = 'block';
      } else {
        displayOrders(response.orders);
      }
    }
  } catch (error) {
    console.error('Error loading orders:', error);
  }
}

function displayOrders(orders) {
  const container = document.getElementById('ordersList');

  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Order #${order.id}</div>
        <div class="order-status">
          <span class="status-badge status-${order.status}">${order.status.toUpperCase()}</span>
        </div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="label">Date:</span>
          <span class="value">${new Date(order.created_at).toLocaleDateString()}</span>
        </div>
        <div class="detail-row">
          <span class="label">Total:</span>
          <span class="value">$${order.total_amount.toFixed(2)}</span>
        </div>
        <div class="detail-row">
          <span class="label">Items:</span>
          <span class="value">${order.items ? order.items.length : 0} item(s)</span>
        </div>
      </div>
      <div class="order-actions">
        <button onclick="viewOrderDetails(${order.id})" class="btn btn-secondary">View Details</button>
        ${order.status === 'pending' || order.status === 'confirmed' ? `
          <button onclick="cancelUserOrder(${order.id})" class="btn btn-outline">Cancel Order</button>
        ` : ''}
      </div>
    </div>
  `).join('');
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

  const itemsHtml = order.items.map(item => `
    <div class="detail-item">
      <div class="item-image">
        <img src="${item.image_url}" alt="${item.name}">
      </div>
      <div class="item-info">
        <h4>${item.name}</h4>
        <p>Quantity: ${item.quantity} x $${item.price.toFixed(2)}</p>
      </div>
      <div class="item-total">
        $${(item.quantity * item.price).toFixed(2)}
      </div>
    </div>
  `).join('');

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
          <span class="value"><strong class="status-${order.status}">${order.status.toUpperCase()}</strong></span>
        </div>
        <div class="detail-row">
          <span class="label">Order Date:</span>
          <span class="value">${new Date(order.created_at).toLocaleString()}</span>
        </div>
      </div>

      <div class="detail-section">
        <h3>Shipping Address</h3>
        <p>${order.shipping_address}</p>
      </div>

      <div class="detail-section">
        <h3>Order Items</h3>
        ${itemsHtml}
      </div>

      <div class="detail-section">
        <h3>Order Total</h3>
        <div class="detail-row">
          <span class="label">Total Amount:</span>
          <span class="value"><strong>$${order.total_amount.toFixed(2)}</strong></span>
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
