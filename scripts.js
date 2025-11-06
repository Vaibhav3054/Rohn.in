/**
 * RØHN.IN JavaScript
 * 
 * To customize:
 * - Update products array to add/remove products
 * - Change LAUNCH_DATE for countdown timer
 * - Modify cart functionality as needed
 */

// Configuration
const LAUNCH_DATE = new Date('2025-11-11T00:00:00');

// Sample Product Data - Add new products here
const products = [
    {
        id: 'tshirt-001',
        name: 'Oversized Essential Tee',
        price: 1299,
        category: 't-shirts',
        description: 'Our signature oversized tee crafted from premium cotton. Perfect drape and comfort for everyday wear.',
        images: ['images/product-1-1.jpg', 'images/product-1-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['bestseller', 'essential'],
        features: [
            'Premium 100% cotton',
            'Oversized fit',
            'Reinforced stitching',
            'Machine washable'
        ]
    },
    {
        id: 'polo-tshirt-001',
        name: 'polo T-shirt',
        price: 1299,
        category: 't-shirts',
        description: 'Our signature Polo T-shirt crafted from premium cotton. Perfect drape and comfort for everyday wear.',
        images: ['images/product-7-1.jpg', 'images/product-7-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['bestseller', 'essential'],
        features: [
            'Premium 100% cotton',
            'Oversized fit',
            'Reinforced stitching',
            'Machine washable'
        ]
    },
    {
        id: 'hoodie-001',
        name: 'Minimalist Hoodie',
        price: 2499,
        category: 'hoodies',
        description: 'A clean, minimalist hoodie with premium French terry fabric. Perfect for layering or standalone wear.',
        images: ['images/product-2-1.jpg', 'images/product-2-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['new', 'premium'],
        features: [
            'French terry fabric',
            'Ribbed cuffs and hem',
            'Kangaroo pocket',
            'Pre-shrunk cotton'
        ]
    },
    {
        id: 'cargo-001',
        name: 'Utility Cargo Pants',
        price: 2199,
        category: 'cargos',
        description: 'Functional cargo pants with clean lines. Multiple pockets without the bulk.',
        images: ['images/product-3-1.jpg', 'images/product-3-2.jpg'],
        sizes: ['28', '30', '32', '34'],
        tags: ['utility', 'versatile'],
        features: [
            'Durable cotton twill',
            'Multiple utility pockets',
            'Tapered fit',
            'Reinforced stress points'
        ]
    },
    {
        id: 'jacket-001',
        name: 'Winter Puffer Jacket',
        price: 3999,
        category: 'winterwear',
        description: 'Lightweight yet warm puffer jacket for urban winters. Water-resistant and packable.',
        images: ['images/product-4-1.jpg', 'images/product-4-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['winter', 'premium'],
        features: [
            'Water-resistant shell',
            'Premium insulation',
            'Packable design',
            'Multiple pockets'
        ]
    },
    {
        id: 'tshirt-002',
        name: 'Classic Crew Neck',
        price: 1199,
        category: 't-shirts',
        description: 'The perfect everyday tee with classic fit and superior comfort.',
        images: ['images/product-5-1.jpg', 'images/product-5-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['essential', 'classic'],
        features: [
            '100% combed cotton',
            'Classic fit',
            'Taped neckline',
            'Side-seamed construction'
        ]
    },
    {
        id: 'hoodie-002',
        name: 'Heavyweight Hoodie',
        price: 2799,
        category: 'hoodies',
        description: 'Substantial heavyweight hoodie for cooler days. Built to last with premium details.',
        images: ['images/product-6-1.jpg', 'images/product-6-2.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        tags: ['heavyweight', 'premium'],
        features: [
            '400gsm French terry',
            'Brushed interior',
            'Reinforced drawstrings',
            'Double-lined hood'
        ]
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('rohnCart')) || [];

// DOM Elements
const elements = {
    productsGrid: document.getElementById('productsGrid'),
    cartButton: document.getElementById('cartButton'),
    cartCount: document.getElementById('cartCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    mobileMenuButton: document.getElementById('mobileMenuButton'),
    navMenu: document.getElementById('navMenu'),
    productModal: document.getElementById('productModal'),
    modalClose: document.getElementById('modalClose'),
    modalBody: document.getElementById('modalBody'),
    newsletterForm: document.getElementById('newsletterForm'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    searchButton: document.getElementById('searchButton'),
    searchModal: document.getElementById('searchModal'),
    searchClose: document.getElementById('searchClose'),
    searchInput: document.getElementById('searchInput'),
    searchResults: document.getElementById('searchResults')
};

// Initialize Application
function init() {
    console.log('Initializing RØHN application...');
    renderProducts();
    setupEventListeners();
    updateCartUI();
    startCountdown();
    preloadHeroImage();
}

// Render Products Grid
function renderProducts(filterCategory = 'all') {
    console.log('Rendering products for category:', filterCategory);
    const filteredProducts = filterCategory === 'all' 
        ? products 
        : products.filter(product => product.category === filterCategory);
    
    elements.productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
            <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price}</div>
                <div class="product-actions">
                    <a href="product.html?id=${product.id}" class="view-details-btn">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
    
    // Remove the old event listeners since we're using onclick now
}

// Remove the attachProductEventListeners function since we don't need it anymore
// Also remove any quick view modal related functions if they exist

// Setup Event Listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Mobile Menu
    elements.mobileMenuButton.addEventListener('click', toggleMobileMenu);
    
    // Cart
    elements.cartButton.addEventListener('click', toggleCart);
    elements.cartClose.addEventListener('click', toggleCart);
    
    // Modal
    elements.modalClose.addEventListener('click', closeModal);
    elements.productModal.addEventListener('click', (e) => {
        if (e.target === elements.productModal) closeModal();
    });
    
    // Newsletter Form
    elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    
    // Filter Tabs
    elements.filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            elements.filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderProducts(category);
        });
    });
    
    // Search Functionality
    if (elements.searchButton) {
        elements.searchButton.addEventListener('click', openSearchModal);
        console.log('Search button event listener added');
    } else {
        console.error('Search button not found!');
    }
    
    if (elements.searchClose) {
        elements.searchClose.addEventListener('click', closeSearchModal);
    }
    
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', handleSearchInput);
    }
    
    if (elements.searchModal) {
        elements.searchModal.addEventListener('click', (e) => {
            if (e.target === elements.searchModal) closeSearchModal();
        });
    }
    
    // Close modals on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCart();
            closeSearchModal();
        }
    });
    
    console.log('All event listeners set up');



    // In setupEventListeners function, add:
    // Footer Newsletter Form
    const footerNewsletterForm = document.querySelector('.newsletter-form-footer');
    if (footerNewsletterForm) {
        footerNewsletterForm.addEventListener('submit', handleFooterNewsletterSubmit);
    }


}

// Attach event listeners to product elements
function attachProductEventListeners() {
    // Use event delegation for quick view buttons
    elements.productsGrid.addEventListener('click', (e) => {
        const quickViewBtn = e.target.closest('.quick-view-btn');
        if (quickViewBtn) {
            const productId = quickViewBtn.dataset.productId;
            console.log('Quick view clicked for product:', productId);
            openProductModal(productId);
        }
    });
}

// Search Functions
function openSearchModal() {
    console.log('Opening search modal');
    elements.searchModal.classList.add('active');
    elements.searchInput.focus();
    document.body.style.overflow = 'hidden';
}

function closeSearchModal() {
    console.log('Closing search modal');
    elements.searchModal.classList.remove('active');
    elements.searchInput.value = '';
    elements.searchResults.innerHTML = '';
    document.body.style.overflow = 'auto';
}

function handleSearchInput(e) {
    const searchTerm = e.target.value.trim().toLowerCase();
    console.log('Searching for:', searchTerm);
    
    if (searchTerm.length === 0) {
        elements.searchResults.innerHTML = '';
        return;
    }
    
    // Show loading state
    elements.searchResults.innerHTML = '<div class="search-loading">Searching...</div>';
    
    // Simulate search delay for better UX
    setTimeout(() => {
        performSearch(searchTerm);
    }, 300);
}

function performSearch(searchTerm) {
    console.log('Performing search for:', searchTerm);
    const results = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    console.log('Search results:', results);
    displaySearchResults(results);
}

function displaySearchResults(results) {
    if (results.length === 0) {
        elements.searchResults.innerHTML = '<div class="no-results">No products found. Try different keywords.</div>';
        return;
    }
    
    elements.searchResults.innerHTML = results.map(product => `
        <div class="search-result-item" data-product-id="${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" class="search-result-image">
            <div class="search-result-info">
                <div class="search-result-name">${product.name}</div>
                <div class="search-result-price">₹${product.price}</div>
            </div>
        </div>
    `).join('');
    
    // Add click event to search results
    elements.searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            const productId = item.dataset.productId;
            console.log('Search result clicked:', productId);
            closeSearchModal();
            openProductModal(productId);
        });
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    elements.navMenu.classList.toggle('active');
}

// Cart Functions
function toggleCart() {
    elements.cartSidebar.classList.toggle('active');
    renderCartItems();
}

function closeCart() {
    elements.cartSidebar.classList.remove('active');
}

function addToCart(productId, size = 'M') {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            size: size,
            quantity: 1,
            image: product.images[0]
        });
    }
    
    updateCartUI();
    saveCart();
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    updateCartUI();
    saveCart();
    renderCartItems();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
}

function renderCartItems() {
    if (cart.length === 0) {
        elements.cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
        elements.cartTotal.textContent = '0';
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.cartTotal.textContent = total;
    
    elements.cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Size: ${item.size} | Qty: ${item.quantity}</p>
                <p>₹${item.price * item.quantity}</p>
            </div>
            <button class="remove-from-cart" data-id="${item.id}" data-size="${item.size}">×</button>
        </div>
    `).join('');
    
    // Add event listeners to remove buttons
    elements.cartItems.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.target.dataset.id;
            const size = e.target.dataset.size;
            removeFromCart(productId, size);
        });
    });
}

function saveCart() {
    localStorage.setItem('rohnCart', JSON.stringify(cart));
}

// Product Modal
function openProductModal(productId) {
    console.log('Opening product modal for:', productId);
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    elements.modalBody.innerHTML = `
        <div class="modal-product">
            <div class="product-gallery">
                <div class="main-image">
                    <img src="${product.images[0]}" alt="${product.name}" id="mainProductImage">
                </div>
                <div class="thumbnail-gallery">
                    ${product.images.map((image, index) => `
                        <img src="${image}" alt="${product.name} view ${index + 1}" 
                             class="thumbnail ${index === 0 ? 'active' : ''}" 
                             data-image="${image}">
                    `).join('')}
                </div>
            </div>
            
            <div class="product-details">
                <h2>${product.name}</h2>
                <div class="product-price">₹${product.price}</div>
                <p class="product-description">${product.description}</p>
                
                <div class="size-selector">
                    <label>Size:</label>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-option" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                    <a href="#" class="size-chart-link">Size Guide</a>
                </div>
                
                <div class="product-features">
                    <h4>Features</h4>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <button class="btn btn-primary btn-full add-to-cart-modal" data-product-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners for modal
    setupModalEventListeners(product);
    
    elements.productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function setupModalEventListeners(product) {
    const thumbnails = elements.modalBody.querySelectorAll('.thumbnail');
    const mainImage = elements.modalBody.querySelector('#mainProductImage');
    const sizeOptions = elements.modalBody.querySelectorAll('.size-option');
    const addToCartButton = elements.modalBody.querySelector('.add-to-cart-modal');
    
    // Set first size as active by default
    if (sizeOptions.length > 0) {
        sizeOptions[0].classList.add('active');
    }
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImage.src = thumb.dataset.image;
        });
    });
    
    sizeOptions.forEach(option => {
        option.addEventListener('click', () => {
            sizeOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });
    
    addToCartButton.addEventListener('click', () => {
        const selectedSize = elements.modalBody.querySelector('.size-option.active')?.dataset.size || product.sizes[0];
        addToCart(product.id, selectedSize);
        closeModal();
    });
}

function closeModal() {
    elements.productModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Newsletter Form
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    
    // Simulate form submission
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Subscribing...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        alert(`Thank you for subscribing with ${email}! You'll receive 10% off at launch.`);
        e.target.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

// Countdown Timer
function startCountdown() {
    function updateCountdown() {
        const now = new Date();
        const difference = LAUNCH_DATE - now;
        
        if (difference <= 0) {
            document.querySelector('.countdown').innerHTML = 'Launched!';
            return;
        }
        
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 60000);
}

// Image Preloader
function preloadHeroImage() {
    const heroImage = document.getElementById('heroImage');
    if (heroImage) {
        const img = new Image();
        img.src = heroImage.src;
        img.onload = () => {
            heroImage.style.opacity = '1';
        };
    }
}




// Footer Newsletter Form Handler
function handleFooterNewsletterSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Subscribing...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        alert(`Thank you for subscribing with ${email}! You'll receive updates on new collections.`);
        e.target.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}




// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Debug: Check if elements are found
console.log('DOM Elements check:');
console.log('Search Button:', elements.searchButton);
console.log('Search Modal:', elements.searchModal);
console.log('Search Input:', elements.searchInput);
console.log('Search Results:', elements.searchResults);



/**
 * PRODUCT DATA STRUCTURE EXAMPLE:
 * 
 * To add a new product, copy this object and modify the values:
 * 
 * {
 *     id: 'unique-product-id',
 *     name: 'Product Name',
 *     price: 1999,
 *     category: 'category-name',
 *     description: 'Product description...',
 *     images: ['images/product-1.jpg', 'images/product-2.jpg'],
 *     sizes: ['S', 'M', 'L', 'XL'],
 *     tags: ['featured', 'new'],
 *     features: [
 *         'Feature 1',
 *         'Feature 2',
 *         'Feature 3'
 *     ]
 * }
 * 
 * To drop a new collection, append its product objects into the products array and re-deploy.
 */


// Add this function to your scripts.js
function openEarlyAccessModal() {
    const email = prompt('Enter your email for early access and 10% off at launch:');
    if (email) {
        alert(`Thank you! ${email} has been added to our early access list. You'll receive 10% off at launch!`);
        
        // Visual feedback
        const button = document.querySelector('.early-access-btn');
        const originalHTML = button.innerHTML;
        button.innerHTML = '<span class="btn-icon">✓</span> Email Saved!';
        button.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.background = '';
        }, 3000);
    }
}