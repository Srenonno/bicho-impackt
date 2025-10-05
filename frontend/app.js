// API Configuration
const API_BASE_URL = 'http://localhost:8000/api';

// State
let allProducts = [];
let categories = [];

// DOM Elements
const featuredProductsContainer = document.getElementById('featured-products');
const allProductsContainer = document.getElementById('all-products');
const categoriesContainer = document.getElementById('categories-container');
const filterTabs = document.querySelectorAll('.filter-tab');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadProducts();
    setupEventListeners();
    setupSmoothScroll();
    
    // Check if returning from product page with category filter
    const filterCategory = localStorage.getItem('filterCategory');
    if (filterCategory) {
        // Wait for products to load then filter
        setTimeout(() => {
            filterTabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.getAttribute('data-category') === filterCategory) {
                    tab.classList.add('active');
                }
            });
            filterProducts(filterCategory);
            localStorage.removeItem('filterCategory');
        }, 500);
    }
});

// Smooth Scroll
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Event Listeners
function setupEventListeners() {
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const category = tab.getAttribute('data-category');
            filterProducts(category);
        });
    });
}

// Load Categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        categories = await response.json();
        renderCategories(categories);
    } catch (error) {
        console.error('Error loading categories:', error);
        categoriesContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Unable to load categories. Please try again later.</p>';
    }
}

// Load Products
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        allProducts = await response.json();
        
        // Load featured products
        const featuredProducts = allProducts.filter(p => p.featured === 1);
        renderProducts(featuredProducts, featuredProductsContainer);
        
        // Load all products
        renderProducts(allProducts, allProductsContainer);
    } catch (error) {
        console.error('Error loading products:', error);
        featuredProductsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Unable to load products. Please try again later.</p>';
        allProductsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Unable to load products. Please try again later.</p>';
    }
}

// Render Categories
function renderCategories(categoriesData) {
    const icons = {
        'Candle Bouquets': '🕯️',
        'Edible Gift Boxes': '🎁',
        'Self-Care Kits': '💆',
        'Personalized Gifts': '💝'
    };

    categoriesContainer.innerHTML = categoriesData.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')">
            <div class="category-icon">${icons[category.name] || '✨'}</div>
            <h3 class="category-name">${category.name}</h3>
            <p class="category-description">${category.description}</p>
        </div>
    `).join('');
}

// Render Products
function renderProducts(products, container) {
    if (products.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-muted); grid-column: 1/-1;">No products found in this category.</p>';
        return;
    }

    container.innerHTML = products.map(product => {
        const category = categories.find(c => c.id === product.category_id);
        return `
            <div class="product-card" onclick="showProductDetail(${product.id})">
                ${product.featured ? '<div class="product-badge">Featured</div>' : ''}
                <img src="${product.image_url}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-info">
                    <div class="product-category">${category ? category.name : 'Product'}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Filter Products
function filterProducts(categoryName) {
    let filteredProducts = allProducts;
    
    if (categoryName !== 'all') {
        filteredProducts = allProducts.filter(product => {
            const category = categories.find(c => c.id === product.category_id);
            return category && category.name === categoryName;
        });
    }
    
    renderProducts(filteredProducts, allProductsContainer);
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Filter by Category (from category cards)
function filterByCategory(categoryName) {
    // Update active tab
    filterTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-category') === categoryName) {
            tab.classList.add('active');
        }
    });
    
    filterProducts(categoryName);
}

// Show Product Detail - Redirect to product page
function showProductDetail(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Close Modal (deprecated - kept for compatibility)
function closeModal() {
    // Modal functionality removed, redirecting to product page instead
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

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

