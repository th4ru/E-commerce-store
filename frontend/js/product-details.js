// js/product-details.js - Product Details Page Controller
let currentProduct = null;

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (productId) {
    await loadProductDetails(productId);
    await loadRelatedProducts(productId);
  } else {
    document.getElementById('productDetailsContainer').innerHTML = '<p class="error">Product not found</p>';
  }
});

async function loadProductDetails(productId) {
  try {
    const container = document.getElementById('productDetailsContainer');
    container.innerHTML = '<div class="loading">Loading product details...</div>';

    const response = await getProductById(productId);

    if (response.success && response.product) {
      currentProduct = response.product;
      displayProductDetails(response.product);
    } else {
      container.innerHTML = '<p class="error">Failed to load product details</p>';
    }
  } catch (error) {
    console.error('Error loading product:', error);
  }
}

function displayProductDetails(product) {
  const container = document.getElementById('productDetailsContainer');

  container.innerHTML = `
    <div class="product-details-container">
      <div class="product-details-image">
        <img src="${product.image_url}" alt="${product.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/800x600?text=No+Image';">
      </div>
      <div class="product-details-info">
        <div class="product-details-category">${product.category}</div>
        <h1 class="product-details-title">${product.name}</h1>
        
        <div class="product-details-price">
          <span class="price">$${(Number(product.price) || 0).toFixed(2)}</span>
          <span class="stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
            ${product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
          </span>
        </div>

        <div class="product-details-description">
          <h3>Description</h3>
          <p>${product.description}</p>
        </div>

        <div class="product-details-actions">
          <div class="quantity-selector">
            <label for="quantity">Quantity:</label>
            <div class="quantity-input">
              <button onclick="decreaseQuantity()" class="qty-btn">-</button>
              <input type="number" id="quantity" value="1" min="1" max="${product.stock}" readonly>
              <button onclick="increaseQuantity(${product.stock})" class="qty-btn">+</button>
            </div>
          </div>
          <button onclick="addToCartFromDetails(${product.id})" class="btn btn-primary btn-large" ${product.stock === 0 ? 'disabled' : ''}>
            Add to Cart
          </button>
        </div>

        <div class="product-details-specs">
          <h3>Product Details</h3>
          <table>
            <tr>
              <td>Product ID:</td>
              <td>#${product.id}</td>
            </tr>
            <tr>
              <td>Category:</td>
              <td>${product.category}</td>
            </tr>
            <tr>
              <td>Stock:</td>
              <td>${product.stock} items</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  `;
}

async function loadRelatedProducts(productId) {
  try {
    const response = await getProductById(productId);

    if (response.success && response.product) {
      const category = response.product.category;
      const allProducts = await getAllProducts({ category });

      if (allProducts.success && allProducts.products) {
        const related = allProducts.products
          .filter(p => p.id !== parseInt(productId))
          .slice(0, 4);

        displayRelatedProducts(related);
      }
    }
  } catch (error) {
    console.error('Error loading related products:', error);
  }
}

function displayRelatedProducts(products) {
  const container = document.getElementById('relatedProducts');

  if (products.length === 0) {
    container.innerHTML = '<p>No related products found</p>';
    return;
  }

  container.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image_url}" alt="${product.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/500?text=No+Image';">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <span class="product-price">$${(Number(product.price) || 0).toFixed(2)}</span>
        <button onclick="goToProduct(${product.id})" class="btn btn-secondary btn-small">View</button>
      </div>
    </div>
  `).join('');
}

function goToProduct(id) {
  window.location.href = `product-details.html?id=${id}`;
}

function decreaseQuantity() {
  const input = document.getElementById('quantity');
  if (input.value > 1) {
    input.value = parseInt(input.value) - 1;
  }
}

function increaseQuantity(maxStock) {
  const input = document.getElementById('quantity');
  if (input.value < maxStock) {
    input.value = parseInt(input.value) + 1;
  }
}

async function addToCartFromDetails(productId) {
  const token = localStorage.getItem('token');

  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  const quantity = parseInt(document.getElementById('quantity').value);

  try {
    const response = await addToCart(productId, quantity);

    if (response.success) {
      alert('Product added to cart!');
      updateAuthUI();
      document.getElementById('quantity').value = 1;
    } else {
      alert(response.message || 'Error adding product to cart');
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    alert('Error adding product to cart');
  }
}
