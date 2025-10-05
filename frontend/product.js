// API Configuration
const API_BASE_URL = 'http://localhost:8000/api';

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// DOM Elements
const loadingState = document.getElementById('loading-state');
const productContent = document.getElementById('product-content');
const errorState = document.getElementById('error-state');
const relatedProductsSection = document.getElementById('related-products-section');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (productId) {
        loadProductDetails();
    } else {
        showError();
    }
});

// Load Product Details
async function loadProductDetails() {
    try {
        loadingState.style.display = 'flex';
        productContent.style.display = 'none';
        errorState.style.display = 'none';

        const response = await fetch(`${API_BASE_URL}/products/${productId}`);
        
        if (!response.ok) {
            throw new Error('Product not found');
        }

        const product = await response.json();
        displayProduct(product);
        loadRelatedProducts(product.category_id);
        
    } catch (error) {
        console.error('Error loading product:', error);
        showError();
    }
}

// Display Product
function displayProduct(product) {
    // Update page title
    document.title = `${product.name} - PARAGON`;

    // Product Image
    document.getElementById('product-image').src = product.image_url;
    document.getElementById('product-image').alt = product.name;

    // Badge (if featured)
    const badge = document.getElementById('product-badge');
    if (product.featured === 1) {
        badge.textContent = 'Featured';
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }

    // Category
    document.getElementById('product-category').textContent = product.category.name;

    // Title
    document.getElementById('product-title').textContent = product.name;

    // Price
    document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;

    // Description
    document.getElementById('product-description').textContent = product.description;

    // View Category Button
    const viewCategoryBtn = document.getElementById('view-category-btn');
    viewCategoryBtn.onclick = () => {
        window.location.href = `index.html#products`;
        // Store category to filter after redirect
        localStorage.setItem('filterCategory', product.category.name);
    };

    // Add to Cart Button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    addToCartBtn.onclick = () => {
        // Placeholder for add to cart functionality
        addToCartBtn.textContent = '✓ Added to Cart';
        addToCartBtn.style.background = 'var(--forest-green-light)';
        setTimeout(() => {
            addToCartBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 10px;">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Add to Cart
            `;
            addToCartBtn.style.background = '';
        }, 2000);
    };

    // Show content
    loadingState.style.display = 'none';
    productContent.style.display = 'block';
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load Related Products (same category)
async function loadRelatedProducts(categoryId) {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/products`);
        const products = await response.json();
        
        // Filter out current product and limit to 4
        const relatedProducts = products
            .filter(p => p.id !== parseInt(productId))
            .slice(0, 4);

        if (relatedProducts.length > 0) {
            displayRelatedProducts(relatedProducts);
            relatedProductsSection.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading related products:', error);
    }
}

// Display Related Products
function displayRelatedProducts(products) {
    const container = document.getElementById('related-products');
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            ${product.featured ? '<div class="product-badge">Featured</div>' : ''}
            <img src="${product.image_url}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <div class="product-category">${product.category ? product.category.name : 'Product'}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Navigate to product page
function viewProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

// Show Error State
function showError() {
    loadingState.style.display = 'none';
    productContent.style.display = 'none';
    errorState.style.display = 'flex';
}

// Navbar scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

