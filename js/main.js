// Main application functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    init();
});

function init() {
    // Load products
    loadProducts();
    
    // Setup navigation
    setupNavigation();
    
    // Initialize cart UI
    updateCartUI();
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active states
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target page
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetId) {
                    page.classList.add('active');
                }
            });
        });
    });
}

// Product loading and rendering
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-content">
                <span class="product-badge">${product.team}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                
                <div class="product-options">
                    <div class="option-group">
                        <label class="option-label">Tamanho</label>
                        <select class="select size-select" data-product-id="${product.id}">
                            <option value="">Selecione o tamanho</option>
                            ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                        </select>
                    </div>
                    
                    <div class="option-group">
                        <label class="option-label">Cor</label>
                        <select class="select color-select" data-product-id="${product.id}">
                            <option value="">Selecione a cor</option>
                            ${product.colors.map(color => `<option value="${color}">${color}</option>`).join('')}
                        </select>
                    </div>
                </div>
                
                <button class="btn btn-primary btn-full" onclick="handleAddToCart('${product.id}')">
                    <i class="fas fa-shopping-cart"></i>
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

// Handle add to cart
function handleAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    const sizeSelect = document.querySelector(`.size-select[data-product-id="${productId}"]`);
    const colorSelect = document.querySelector(`.color-select[data-product-id="${productId}"]`);
    
    const selectedSize = sizeSelect.value;
    const selectedColor = colorSelect.value;
    
    if (!selectedSize || !selectedColor) {
        showToast('Por favor, selecione tamanho e cor antes de adicionar ao carrinho.');
        return;
    }
    
    addToCart(product, selectedSize, selectedColor);
    
    // Reset selects
    sizeSelect.value = '';
    colorSelect.value = '';
}

// Contact form handling
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    showToast('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    
    // Reset form
    e.target.reset();
    
    console.log('Form submitted:', data);
}

// Utility functions
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Handle responsive navigation
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
    }
});