// Cart functionality
let cart = [];

// Cart management functions
function addToCart(product, size, color, quantity = 1) {
    const existingItem = cart.find(item => 
        item.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            selectedSize: size,
            selectedColor: color,
            quantity: quantity
        });
    }

    updateCartUI();
    showToast(`${product.name} foi adicionado ao carrinho!`);
}

function removeFromCart(productId, size, color) {
    cart = cart.filter(item => 
        !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
    );
    updateCartUI();
}

function updateQuantity(productId, size, color, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId, size, color);
        return;
    }

    const item = cart.find(item => 
        item.id === productId && 
        item.selectedSize === size && 
        item.selectedColor === color
    );

    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
    }
}

function getTotalItems() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function getTotalPrice() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    cart = [];
    updateCartUI();
}

// UI Update functions
function updateCartUI() {
    updateCartCount();
    updateCartModal();
}

function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    const totalItems = getTotalItems();
    
    countElement.textContent = totalItems;
    countElement.classList.toggle('hidden', totalItems === 0);
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        // Render cart items
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-content">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-team">${item.team}</span>
                    <div class="cart-item-details">
                        <span>Tamanho: ${item.selectedSize}</span>
                        <span>•</span>
                        <span>Cor: ${item.selectedColor}</span>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', '${item.selectedSize}', '${item.selectedColor}', ${item.quantity - 1})">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', '${item.selectedSize}', '${item.selectedColor}', ${item.quantity + 1})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</span>
                            <button class="remove-btn" onclick="removeFromCart('${item.id}', '${item.selectedSize}', '${item.selectedColor}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Update total
        cartTotal.textContent = `R$ ${getTotalPrice().toFixed(2)}`;
    }
}

// Modal functions
function openCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    updateCartModal();
}

function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Close modal when clicking outside
document.getElementById('cartModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCart();
    }
});