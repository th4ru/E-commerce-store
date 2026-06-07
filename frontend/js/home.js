// js/home.js - Home Page Controller
let allProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadProducts();
  await loadCategories();
});

async function loadProducts(filters = {}) {
  try {
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '<div class="loading">Loading products...</div>';

    const response = await getAllProducts(filters);

    if (response.success && response.products) {
      allProducts = response.products;
      displayProducts(response.products);
    } else {
      productsList.innerHTML = '<p class="error">Failed to load products</p>';
    }
    } catch (error) {
      console.error('Error loading products:', error);
      const productsList = document.getElementById('productsList');
      if (productsList) {
        productsList.innerHTML = '<p class="error">Error loading products. Please refresh the page.</p>';
      }
    }
}

function displayProducts(products) {
  const productsList = document.getElementById('productsList');

  if (products.length === 0) {
    productsList.innerHTML = '<p class="error">No products found</p>';
    return;
  }

  productsList.innerHTML = products.map(product => {
    const price = Number(product.price) || 0;
    return `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image_url}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='https://via.placeholder.com/500?text=No+Image';">
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description.substring(0, 60)}...</p>
        <div class="product-footer">
          <span class="product-price">$${price.toFixed(2)}</span>
          <span class="product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
            ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div class="product-actions">
          <button onclick="goToProduct(${product.id})" class="btn btn-secondary">View Details</button>
          <button onclick="addProductToCart(${product.id})" class="btn btn-primary" ${product.stock === 0 ? 'disabled' : ''}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
  }).join('');
}

async function loadCategories() {
  try {
    const response = await getCategories();
    if (response.success && response.categories) {
      const categoryFilter = document.getElementById('categoryFilter');
      if (categoryFilter) {
        const currentValue = categoryFilter.value;
        categoryFilter.innerHTML = '<option value="">All Categories</option>' +
          response.categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
        categoryFilter.value = currentValue;
      }
    }
  } catch (error) {
    console.error('Error loading categories:', error);
  }
}

function applyFilters() {
  const searchTerm = document.getElementById('searchInput')?.value || '';
  const category = document.getElementById('categoryFilter')?.value || '';

  const filters = {
    ...(searchTerm && { search: searchTerm }),
    ...(category && { category })
  };

  loadProducts(filters);
}

function goToProduct(id) {
  window.location.href = `product-details.html?id=${id}`;
}

async function addProductToCart(productId) {
  const token = localStorage.getItem('token');

  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const response = await addToCart(productId, 1);

    if (response.success) {
      alert('Product added to cart!');
      updateAuthUI();
    } else {
      alert(response.message || 'Error adding product to cart');
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    alert('Error adding product to cart');
  }
}
