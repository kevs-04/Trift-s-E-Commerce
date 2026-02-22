// Re-WEAR Logic

// --- Constants & State ---
const STORAGE_USER_KEY = 'rewear_user';
const STORAGE_CART_KEY = 'rewear_cart';
const STORAGE_USERS_DB = 'rewear_users_db'; // For simulating a database of registered users

let currentUser = null;
let cart = JSON.parse(localStorage.getItem(STORAGE_CART_KEY)) || [];
let displayedOutfits = [];

// Mock Outfit Database (Smart Builder Components)
const tops = ['Vintage Denim Jacket', 'Oversized Graphic Tee', 'Silk Blouse', 'Flannel Shirt'];
const bottoms = ['Cargo Pants', 'Ripped Mom Jeans', 'Pleated Skirt', 'Corduroy Trousers'];
const shoes = ['Chunky Sneakers', 'Doc Martens', 'Canvas Slip-ons', 'Leather Boots'];

// --- CUSTOMIZE IMAGES HERE ---
// 1. Save your photos in the 'images' folder.
// 2. Update the paths below (e.g., 'images/my-outfit-1.jpg').
const images = [
    'images/outfit1.jpg',
    'images/outfit2.jpg',
    'images/outfit3.jpg',
    'images/outfit4.jpg',
    'images/outfit5.jpg',
    'images/outfit6.jpg',
    'images/outfit7.jpg',
    'images/outfit8.jpg',
    'images/outfit9.jpg',
    'images/outfit10.jpg',
    'images/outfit11.jpg',
    'images/outfit12.jpg',
    'images/outfit13.jpg'
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    checkSession();
    updateCartUI();
    renderOutfits();

    // Auth Event Listeners
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
});

// --- Authentication ---
function checkSession() {
    const storedUser = localStorage.getItem(STORAGE_USER_KEY);
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        updateWelcomeMessage();
        showNav();
        navigateTo('home');
    } else {
        navigateTo('auth');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    const users = JSON.parse(localStorage.getItem(STORAGE_USERS_DB)) || [];

    if (users.find(u => u.email === email)) {
        alert('User already exists!');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem(STORAGE_USERS_DB, JSON.stringify(users));

    alert('Registration successful! Please login.');
    toggleAuth('login');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem(STORAGE_USERS_DB)) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
        updateWelcomeMessage();
        showNav();
        navigateTo('home');
    } else {
        alert('Invalid credentials!');
    }
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem(STORAGE_USER_KEY);
    cart = []; // Optional: Clear cart on logout
    localStorage.removeItem(STORAGE_CART_KEY); // Optional
    hideNav();
    navigateTo('auth');
}

function updateWelcomeMessage() {
    if (currentUser) {
        document.getElementById('welcome-msg').innerText = `Welcome, ${currentUser.name}!`;
    }
}

function toggleAuth(mode) {
    if (mode === 'register') {
        document.getElementById('login-form-container').classList.add('hidden');
        document.getElementById('register-form-container').classList.remove('hidden');
    } else {
        document.getElementById('register-form-container').classList.add('hidden');
        document.getElementById('login-form-container').classList.remove('hidden');
    }
}

// --- Navigation ---
function navigateTo(sectionId) {
    const sections = ['auth-section', 'home-section', 'outfits-section', 'cart-section'];

    // Hide all
    sections.forEach(id => document.getElementById(id).classList.add('hidden'));

    // Show target
    if (sectionId === 'auth') {
        document.getElementById('auth-section').classList.remove('hidden');
    } else if (sectionId === 'home') {
        document.getElementById('home-section').classList.remove('hidden');
    } else if (sectionId === 'outfits') {
        document.getElementById('outfits-section').classList.remove('hidden');
        renderOutfits();
    } else if (sectionId === 'cart') {
        document.getElementById('cart-section').classList.remove('hidden');
        renderCart();
    }
}

function showNav() {
    document.getElementById('navbar').classList.remove('hidden');
}

function hideNav() {
    document.getElementById('navbar').classList.add('hidden');
}

// --- Outfits & Smart Builder ---
function generateRandomOutfit() {
    const randomTop = tops[Math.floor(Math.random() * tops.length)];
    const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
    const randomShoes = shoes[Math.floor(Math.random() * shoes.length)];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    const price = Math.floor(Math.random() * 50) + 30; // Random price 30-80

    const outfit = {
        id: Date.now(), // Simple unique ID
        name: `Smart Bundle #${Math.floor(Math.random() * 1000)}`,
        items: [randomTop, randomBottom, randomShoes],
        price: price,
        image: randomImage,
        isExclusive: true
    };

    displayedOutfits.unshift(outfit);

    // If on outfits page, add to top
    const container = document.getElementById('outfit-grid');
    if (container) {
        const card = createOutfitCard(outfit);
        container.insertBefore(card, container.firstChild);
    }

    navigateTo('outfits');
    alert('✨ New Outfit Generated!');
    return outfit;
}

function renderOutfits() {
    const container = document.getElementById('outfit-grid');

    if (displayedOutfits.length === 0) {
        for (let i = 0; i < 4; i++) {
            displayedOutfits.push(generateMockOutfit(i));
        }
    }

    container.innerHTML = '';
    displayedOutfits.forEach(outfit => {
        container.appendChild(createOutfitCard(outfit));
    });
}

function generateMockOutfit(index) {
    return {
        id: index + 1000,
        name: `Curated Look ${index + 1}`,
        items: [tops[index % tops.length], bottoms[index % bottoms.length], shoes[index % shoes.length]],
        price: 45 + (index * 10),
        image: images[index % images.length],
        isExclusive: true
    };
}

function createOutfitCard(outfit) {
    const div = document.createElement('div');
    div.className = 'outfit-card';
    div.innerHTML = `
        <div class="outfit-image-container">
            ${outfit.isExclusive ? '<span class="only-you-badge">Only You</span>' : ''}
            <img src="${outfit.image}" alt="${outfit.name}">
        </div>
        <div class="outfit-details">
            <h3>${outfit.name}</h3>
            <p class="outfit-items">${outfit.items.join(', ')}</p>
            <p class="outfit-price">$${outfit.price}</p>
            <button class="btn-primary" onclick="addToCart(${outfit.id})">Add to Cart</button>
        </div>
    `;
    return div;
}

// --- Cart Logic ---
function addToCart(outfitId) {
    const outfit = displayedOutfits.find(o => o.id === outfitId);
    if (outfit) {
        cart.push(outfit);
        localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        updateCartUI();
        alert('Added to cart!');
    }
}

function removeFromCart(outfitId) {
    cart = cart.filter(item => item.id !== outfitId);
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    renderCart();
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = `(${cart.length})`;
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('cart-total').innerText = '$0.00';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
            </div>
            <button class="btn-secondary" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        container.appendChild(div);
    });

    document.getElementById('cart-total').innerText = `$${total.toFixed(2)}`;
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const methodText = paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'gcash' ? 'GCash' : 'Card';

    if (confirm(`Confirm purchase with ${methodText}? \nTotal: ${document.getElementById('cart-total').innerText}`)) {
        alert('Thank you for your purchase! Your unique outfit is on the way.');
        cart = [];
        localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
        renderCart();
        updateCartUI();
        navigateTo('home');
    }
}
