// js/admin.js - Admin Dashboard Controller
let currentEditingProductId = null;
let currentEditingOrderId = null;

document.addEventListener('DOMContentLoaded', async () => {
  if (!requireAdmin()) return;
  await loadAdminData();
});

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Show selected tab
  document.getElementById(tabName + 'Tab').classList.add('active');
  event.target.classList.add('active');

  // Load data for the tab
  if (tabName === 'products') loadProducts();
  else if (tabName === 'orders') loadOrders();
  else if (tabName === 'statistics') loadStatistics();
}

async function loadAdminData() {
  await loadProducts();
}

async function loadProducts() {
  try {
    const response = await getAllProducts();

    if (response.success && response.products) {
      displayProductsTable(response.products);
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

function displayProductsTable(products) {
  const tbody = document.getElementById('productsTableBody');

  tbody.innerHTML = products.map(product => `
    <tr>
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock}</td>
      <td class="actions">
        <button onclick="editProduct(${product.id}, '${product.name}', '${product.description}', ${product.price}, ${product.stock}, '${product.category}', '${product.image_url}')" class="btn btn-secondary btn-small">Edit</button>
        <button onclick="deleteProductConfirm(${product.id})" class="btn btn-outline btn-small">Delete</button>
      </td>
    </tr>
  `).join('');
}

function openProductForm() {
  currentEditingProductId = null;
  document.getElementById('productFormTitle').textContent = 'Add Product';
  document.getElementById('productForm').reset();
  document.getElementById('productFormModal').style.display = 'flex';
}

function editProduct(id, name, description, price, stock, category, image_url) {
  currentEditingProductId = id;
  document.getElementById('productFormTitle').textContent = 'Edit Product';
  document.getElementById('productName').value = name;
  document.getElementById('productDescription').value = description;
  document.getElementById('productPrice').value = price;
  document.getElementById('productStock').value = stock;
  document.getElementById('productCategory').value = category;
  document.getElementById('productImage').value = image_url;
  document.getElementById('productFormModal').style.display = 'flex';
}

function closeProductForm() {
  document.getElementById('productFormModal').style.display = 'none';
}

document.getElementById('productForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const productData = {
    name: document.getElementById('productName').value,
    description: document.getElementById('productDescription').value,
    price: parseFloat(document.getElementById('productPrice').value),
    stock: parseInt(document.getElementById('productStock').value),
    category: document.getElementById('productCategory').value,
    image_url: document.getElementById('productImage').value
  };

  try {
    let response;
    if (currentEditingProductId) {
      response = await updateProduct(currentEditingProductId, productData);
    } else {
      response = await createProduct(productData);
    }

    if (response.success) {
      alert('Product saved successfully');
      closeProductForm();
      await loadProducts();
    } else {
      alert(response.message || 'Error saving product');
    }
  } catch (error) {
    console.error('Error saving product:', error);
  }
});

async function deleteProductConfirm(productId) {
  if (confirm('Are you sure you want to delete this product?')) {
    try {
      const response = await deleteProduct(productId);

      if (response.success) {
        alert('Product deleted successfully');
        await loadProducts();
      } else {
        alert(response.message || 'Error deleting product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  }
}

async function loadOrders() {
  try {
    const response = await getAllOrders();

    if (response.success && response.orders) {
      displayOrdersTable(response.orders);
    }
  } catch (error) {
    console.error('Error loading orders:', error);
  }
}

function displayOrdersTable(orders) {
  const tbody = document.getElementById('ordersTableBody');

  tbody.innerHTML = orders.map(order => {
    const totalAmount = Number(order.total_amount) || 0;
    const status = order.status || 'pending';

    return `
    <tr>
      <td>#${order.id}</td>
      <td>${order.full_name}</td>
      <td>$${totalAmount.toFixed(2)}</td>
      <td><span class="status-badge status-${status}">${status}</span></td>
      <td>${new Date(order.created_at).toLocaleDateString()}</td>
      <td class="actions">
        <button onclick="openOrderStatus(${order.id}, '${status}')" class="btn btn-secondary btn-small">Update Status</button>
      </td>
    </tr>
  `;
  }).join('');
}

function openOrderStatus(orderId, currentStatus) {
  currentEditingOrderId = orderId;
  document.getElementById('newStatus').value = currentStatus;
  document.getElementById('orderStatusModal').style.display = 'flex';
}

function closeOrderStatus() {
  document.getElementById('orderStatusModal').style.display = 'none';
}

document.getElementById('orderStatusForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const status = document.getElementById('newStatus').value;

  try {
    const response = await updateOrderStatus(currentEditingOrderId, status);

    if (response.success) {
      alert('Order status updated successfully');
      closeOrderStatus();
      await loadOrders();
    } else {
      alert(response.message || 'Error updating order');
    }
  } catch (error) {
    console.error('Error updating order:', error);
  }
});

async function loadStatistics() {
  try {
    const response = await getOrderStatistics();

    if (response.success && response.statistics) {
      const stats = response.statistics;
      document.getElementById('totalOrders').textContent = stats.total_orders || 0;
      document.getElementById('totalRevenue').textContent = `$${(stats.total_revenue || 0).toFixed(2)}`;
      document.getElementById('averageOrderValue').textContent = `$${(stats.average_order_value || 0).toFixed(2)}`;
    }
  } catch (error) {
    console.error('Error loading statistics:', error);
  }
}
