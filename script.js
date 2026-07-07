// Shopping Cart State
let cart = [];
const deliveryFee = 3.50;

// DOM Elements
const cartCountElements = document.querySelectorAll('#cart-count');
const cartItemsList = document.getElementById('cart-items-list');
const subtotalElement = document.getElementById('subtotal');
const totalPriceElement = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutForm = document.getElementById('checkout-form');

// Attach event listeners to "Add to Cart" buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));
        
        addToCart(id, name, price);
    });
});

// Add Item to Cart
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    
    updateCartUI();
}

// Change Quantity of Item
function changeQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    
    item.quantity += delta;
    
    // Remove if quantity becomes 0
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }
    
    updateCartUI();
}

// Update Cart View and Figures
function updateCartUI() {
    // 1. Update Total Item Counter in Navbar
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalItems;
    
    // 2. Render Cart Items List
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-message">Your cart is empty. Choose a delicious pizza above to get started!</p>';
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.disabled = false;
        cartItemsList.innerHTML = '';
        
        cart.forEach(item => {
            const itemRow = document.createElement('div');
            itemRow.classList.add('cart-item');
            itemRow.innerHTML = `
                <div class="item-details">
                    <h5>${item.name}</h5>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="quantity-controls">
                    <button class="btn-qty" onclick="changeQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn-qty" onclick="changeQuantity('${item.id}', 1)">+</button>
                </div>
            `;
            cartItemsList.appendChild(itemRow);
        });
    }
    
    // 3. Compute Calculations
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const finalTotal = subtotal > 0 ? subtotal + deliveryFee : 0;
    
    subtotalElement.innerText = `$${subtotal.toFixed(2)}`;
    totalPriceElement.innerText = `$${finalTotal.toFixed(2)}`;
}

// Handle Order Checkout Submission
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (cart.length === 0) return;
    
    const customerName = document.getElementById('name').value;
    const customerPhone = document.getElementById('phone').value;
    const customerAddress = document.getElementById('address').value;
    
    // Simple confirmation prompt simulating API response processing
    alert(`Thank you, ${customerName}! Your order has been placed successfully.\n\nOur delivery rider will bring it to: ${customerAddress}.\nTotal Paid: ${totalPriceElement.innerText}`);
    
    // Reset Cart & Form
    cart = [];
    checkoutForm.reset();
    updateCartUI();
});
