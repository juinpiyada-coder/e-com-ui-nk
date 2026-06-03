// Product Data
const products = [
    {
        id: 1,
        name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
        price: 348.00,
        originalPrice: 398.00,
        rating: 4.8,
        reviews: 12453,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Industry-leading noise cancellation with auto optimizer.",
        inStock: true,
        deliveryDate: "Tomorrow, June 4"
    },
    {
        id: 2,
        name: "Apple Watch Series 9 [GPS 45mm]",
        price: 399.00,
        originalPrice: 429.00,
        rating: 4.9,
        reviews: 8320,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Smartwatch with Midnight Aluminum Case and Midnight Sport Band.",
        inStock: true,
        deliveryDate: "Tomorrow, June 4"
    },
    {
        id: 3,
        name: "GoPro HERO12 Black - Waterproof Action Camera",
        price: 349.99,
        originalPrice: null,
        rating: 4.6,
        reviews: 4210,
        image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "5.3K60 HDR Video, 27MP Photos, 1/1.9\" Image Sensor.",
        inStock: true,
        deliveryDate: "Thursday, June 6"
    },
    {
        id: 4,
        name: "JBL Flip 6 - Portable Bluetooth Speaker",
        price: 99.95,
        originalPrice: 129.95,
        rating: 4.7,
        reviews: 21054,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Powerful sound and deep bass, IP67 waterproof, 12 hours of playtime.",
        inStock: true,
        deliveryDate: "Wednesday, June 5"
    },
    {
        id: 5,
        name: "Keychron K2 Wireless Mechanical Keyboard",
        price: 79.99,
        originalPrice: 89.99,
        rating: 4.5,
        reviews: 3421,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Compact 84 keys, Bluetooth 5.1, Multitasking support, Mac & Windows.",
        inStock: false,
        deliveryDate: null
    },
    {
        id: 6,
        name: "Anker Portable Charger, 313 Power Bank",
        price: 21.99,
        originalPrice: null,
        rating: 4.6,
        reviews: 55432,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "10000mAh Battery Pack with High-Speed PowerIQ Charging Technology.",
        inStock: true,
        deliveryDate: "Tomorrow, June 4"
    },
    {
        id: 7,
        name: "Belkin MagSafe 3-in-1 Wireless Charging Stand",
        price: 149.99,
        originalPrice: null,
        rating: 4.4,
        reviews: 1289,
        image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Fast wireless charging for Apple Watch, iPhone 14, 13, 12, AirPods.",
        inStock: true,
        deliveryDate: "Friday, June 7"
    },
    {
        id: 8,
        name: "Logitech MX Master 3S - Wireless Performance Mouse",
        price: 99.00,
        originalPrice: null,
        rating: 4.8,
        reviews: 9876,
        image: "https://images.unsplash.com/photo-1527814050087-179f018e69e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        shortDescription: "Ultra-fast scrolling, Ergonomic design, 8K DPI track-on-glass sensor.",
        inStock: true,
        deliveryDate: "Tomorrow, June 4"
    }
];

let selectedProductId = products[0].id;
let cartItems = []; // Array of {product, qty}

// DOM Elements
const productGrid = document.getElementById('product-grid');
const buyBox = document.getElementById('buy-box');

// Helper to generate stars
function generateStars(rating, reviews) {
    let starsHtml = '<div class="flex items-center space-x-1">';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += `<svg class="w-4 h-4 text-amazon-yellow fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
        } else if (i === fullStars && hasHalfStar) {
            starsHtml += `<svg class="w-4 h-4 text-amazon-yellow fill-current opacity-60" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
        } else {
            starsHtml += `<svg class="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
        }
    }
    starsHtml += `<span class="text-xs text-amazon-blue hover:text-amazon-orange cursor-pointer ml-1.5 font-medium">${reviews.toLocaleString()}</span></div>`;
    return starsHtml;
}

// Render Product Grid
function renderGrid() {
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const isSelected = product.id === selectedProductId;
        const discountPercentage = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : null;
        
        const card = document.createElement('div');
        card.className = `product-card bg-white border ${isSelected ? 'border-amazon-blue ring-2 ring-amazon-blue shadow-lg' : 'border-gray-200'} rounded-2xl p-5 cursor-pointer flex flex-col h-full relative overflow-hidden group`;
        card.onclick = () => selectProduct(product.id);
        
        card.innerHTML = `
            ${discountPercentage ? `<span class="absolute top-3 left-3 bg-[#CC0C39] text-white text-[11px] font-bold px-2 py-1 rounded-sm tracking-wide z-10">- ${discountPercentage}%</span>` : ''}
            
            <!-- Selection Indicator -->
            ${isSelected ? `<div class="absolute top-3 right-3 bg-amazon-blue text-white rounded-full p-1 z-10">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
            </div>` : ''}

            <div class="h-44 w-full mb-5 flex items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-2">
                <img src="${product.image}" alt="${product.name}" class="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out">
            </div>
            <div class="flex-grow flex flex-col">
                <h3 class="text-[15px] font-medium text-gray-900 line-clamp-2 group-hover:text-amazon-orange transition-colors mb-1.5 leading-snug">${product.name}</h3>
                <div class="mb-2">${generateStars(product.rating, product.reviews)}</div>
                
                <div class="mt-auto">
                    <div class="flex items-baseline space-x-1">
                        <span class="text-xs align-top font-medium">$</span>
                        <span class="text-2xl font-bold tracking-tight">${Math.floor(product.price)}</span>
                        <span class="text-xs align-top font-medium">${(product.price % 1).toFixed(2).substring(2)}</span>
                    </div>
                    ${product.originalPrice ? `<div class="text-xs text-gray-500">List: <span class="line-through">$${product.originalPrice.toFixed(2)}</span></div>` : '<div class="h-4"></div>'}
                    
                    <div class="pt-3 flex items-center space-x-1.5">
                        <span class="w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}"></span>
                        <span class="text-xs font-semibold ${product.inStock ? 'text-green-700' : 'text-red-700'}">
                            ${product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Select Product & Update Buy Box
function selectProduct(id) {
    if(selectedProductId === id) return; // Ignore if clicking same product
    selectedProductId = id;
    renderGrid(); 
    renderBuyBox();
}

// Render Right Side Buy Box
function renderBuyBox() {
    const product = products.find(p => p.id === selectedProductId);
    
    // Add fade-in animation by removing and re-adding class
    buyBox.classList.remove('fade-in');
    void buyBox.offsetWidth; // trigger reflow
    buyBox.classList.add('fade-in');

    buyBox.innerHTML = `
        <div class="flex flex-col space-y-5">
            <div class="relative w-full h-56 rounded-xl overflow-hidden bg-white border border-gray-100 flex items-center justify-center p-4">
                <img src="${product.image}" alt="${product.name}" class="object-contain max-h-full max-w-full drop-shadow-md">
            </div>
            
            <div>
                <span class="bg-amazon-dark text-white text-xs font-bold px-2 py-0.5 rounded-sm mb-2 inline-block">Amazon's Choice</span>
                <h2 class="text-lg font-bold text-gray-900 leading-tight mb-2">${product.name}</h2>
                <div class="flex items-center space-x-2">
                    ${generateStars(product.rating, product.reviews)}
                </div>
            </div>
            
            <div class="w-full h-px bg-gray-200"></div>
            
            <div>
                <div class="flex items-baseline space-x-1 text-[#B12704]">
                    <span class="text-sm align-top font-medium">$</span>
                    <span class="text-4xl font-bold tracking-tight">${Math.floor(product.price)}</span>
                    <span class="text-sm align-top font-medium">${(product.price % 1).toFixed(2).substring(2)}</span>
                </div>
                ${product.originalPrice ? 
                    `<div class="text-sm text-gray-500 mt-1">
                        Typical price: <span class="line-through">$${product.originalPrice.toFixed(2)}</span>
                     </div>` : ''}
            </div>

            <div class="bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm">
                <p class="text-gray-900 font-semibold mb-1 flex items-center">
                    <svg class="w-4 h-4 mr-1.5 text-amazon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    About this item
                </p>
                <p class="text-gray-700 leading-relaxed">${product.shortDescription}</p>
            </div>

            <div class="w-full h-px bg-gray-200"></div>

            <div class="space-y-3">
                ${product.inStock ? 
                    `<h3 class="text-xl text-green-700 font-bold">In Stock</h3>
                     <div class="flex items-start space-x-2 text-sm text-gray-900">
                        <svg class="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                        <p>FREE delivery <strong>${product.deliveryDate}</strong>. Order within <span class="text-green-700">2 hrs 30 mins</span></p>
                     </div>
                     <div class="flex items-center space-x-2 text-sm text-amazon-blue hover:text-amazon-orange cursor-pointer font-medium mt-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span>Deliver to Hong Kong</span>
                     </div>
                     
                     <div class="pt-2">
                        <div class="inline-block relative w-24">
                            <select id="qty-select" class="block appearance-none w-full bg-gray-50 border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-transparent font-medium text-sm">
                                ${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">Qty: ${n}</option>`).join('')}
                            </select>
                            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                        </div>
                     </div>

                     <div class="space-y-2 mt-4">
                        <button id="add-to-cart-btn" onclick="addToCart()" class="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black py-3 px-4 rounded-full font-medium transition-colors border border-[#FCD200] shadow-sm flex items-center justify-center">
                            Add to Cart
                        </button>
                        <button class="w-full bg-[#FFA41C] hover:bg-[#FA8900] text-black py-3 px-4 rounded-full font-medium transition-colors border border-[#FF8F00] shadow-sm flex items-center justify-center">
                            <svg class="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            Buy Now
                        </button>
                     </div>
                    ` 
                    : 
                    `<h3 class="text-xl text-red-700 font-bold">Currently unavailable.</h3>
                     <p class="text-sm text-gray-700">We don't know when or if this item will be back in stock.</p>
                    `
                }
            </div>
            
            <div class="bg-gray-50 rounded-lg p-3 text-xs text-gray-600 space-y-2">
                <div class="grid grid-cols-3 gap-2"><span class="text-gray-500">Ships from</span><span class="col-span-2 font-medium text-gray-900">PrimeStore</span></div>
                <div class="grid grid-cols-3 gap-2"><span class="text-gray-500">Sold by</span><span class="col-span-2 font-medium text-gray-900">PrimeStore</span></div>
                <div class="grid grid-cols-3 gap-2"><span class="text-gray-500">Returns</span><span class="col-span-2 font-medium text-amazon-blue hover:text-amazon-orange hover:underline cursor-pointer">Returnable until Jan 31</span></div>
                <div class="grid grid-cols-3 gap-2"><span class="text-gray-500">Payment</span><span class="col-span-2 font-medium text-amazon-blue hover:text-amazon-orange hover:underline cursor-pointer">Secure transaction</span></div>
            </div>
        </div>
    `;
}

// Add to Cart Logic
function addToCart() {
    const qtySelect = document.getElementById('qty-select');
    const qty = parseInt(qtySelect.value);
    
    const product = products.find(p => p.id === selectedProductId);
    const existingItem = cartItems.find(item => item.product.id === selectedProductId);
    
    if(existingItem) {
        existingItem.qty += qty;
    } else {
        cartItems.push({ product, qty });
    }
    
    updateCartBadge();
    
    // Feedback on button
    const btn = document.getElementById('add-to-cart-btn');
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = `<svg class="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Added to Cart`;
        btn.classList.add('bg-green-600', 'border-green-700', 'text-white', 'hover:bg-green-700');
        btn.classList.remove('bg-[#FFD814]', 'hover:bg-[#F7CA00]', 'text-black', 'border-[#FCD200]');
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('bg-green-600', 'border-green-700', 'text-white', 'hover:bg-green-700');
            btn.classList.add('bg-[#FFD814]', 'hover:bg-[#F7CA00]', 'text-black', 'border-[#FCD200]');
        }, 2000);
    }
}

function updateCartBadge() {
    const count = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.innerText = count;
        cartBadge.classList.add('scale-125', 'bg-red-500', 'text-white', 'transition-all', 'duration-300');
        cartBadge.classList.remove('bg-amazon-orange', 'text-black');
        setTimeout(() => {
            cartBadge.classList.remove('scale-125', 'bg-red-500', 'text-white');
            cartBadge.classList.add('bg-amazon-orange', 'text-black');
        }, 300);
    }
}

// Navigation & Views
const views = ['home-view', 'cart-view', 'checkout-view', 'success-view'];

function showView(viewId) {
    views.forEach(v => {
        document.getElementById(v).classList.add('hidden');
    });
    document.getElementById(viewId).classList.remove('hidden');
    window.scrollTo(0,0);
}

function showHome() {
    showView('home-view');
}

function showCart() {
    renderCart();
    showView('cart-view');
}

function showCheckout() {
    if(cartItems.length === 0) return alert('Your cart is empty!');
    renderCheckoutSummary();
    showView('checkout-view');
}

function showSuccess() {
    showView('success-view');
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.product.id !== productId);
    updateCartBadge();
    renderCart();
}

function updateQty(productId, newQty) {
    const item = cartItems.find(i => i.product.id === productId);
    if(item) {
        item.qty = parseInt(newQty);
        updateCartBadge();
        renderCart();
    }
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const summaryContainer = document.getElementById('cart-summary-container');
    
    if(cartItems.length === 0) {
        container.innerHTML = `<div class="text-center py-12"><p class="text-xl text-gray-500 mb-4">Your Amazon Cart is empty.</p><button onclick="showHome()" class="text-amazon-blue hover:underline font-medium">Continue shopping</button></div>`;
        summaryContainer.innerHTML = '';
        return;
    }

    let itemsHtml = '';
    let subtotal = 0;
    let itemCount = 0;

    cartItems.forEach(item => {
        const p = item.product;
        const itemTotal = p.price * item.qty;
        subtotal += itemTotal;
        itemCount += item.qty;

        itemsHtml += `
            <div class="flex border-b border-gray-200 py-5 last:border-0">
                <div class="w-1/4 max-w-[150px] p-2 bg-gray-50 rounded-lg flex items-center justify-center">
                    <img src="${p.image}" class="object-contain w-full h-full mix-blend-multiply">
                </div>
                <div class="w-3/4 pl-6 flex flex-col">
                    <div class="flex justify-between items-start">
                        <h3 class="font-medium text-lg leading-snug">${p.name}</h3>
                        <p class="font-bold text-xl whitespace-nowrap ml-4">$${p.price.toFixed(2)}</p>
                    </div>
                    <p class="text-sm text-green-700 font-medium mt-1">In Stock</p>
                    <p class="text-xs text-gray-500 mt-1">Eligible for FREE Shipping</p>
                    <div class="mt-auto pt-4 flex items-center space-x-4">
                        <select onchange="updateQty(${p.id}, this.value)" class="border border-gray-300 rounded shadow-sm py-1 px-2 focus:outline-none focus:ring-1 focus:ring-amazon-orange bg-gray-50">
                            ${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}" ${n === item.qty ? 'selected' : ''}>Qty: ${n}</option>`).join('')}
                        </select>
                        <button class="text-sm text-amazon-blue hover:underline border-l border-gray-300 pl-4" onclick="removeFromCart(${p.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = itemsHtml;

    summaryContainer.innerHTML = `
        <h3 class="text-lg mb-3">Subtotal (${itemCount} items): <br><span class="font-bold text-2xl">$${subtotal.toFixed(2)}</span></h3>
        <button onclick="showCheckout()" class="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black py-3 px-4 rounded-full font-bold transition-colors border border-[#FCD200] shadow-sm mt-3">
            Proceed to Checkout
        </button>
    `;
}

function renderCheckoutSummary() {
    const container = document.getElementById('checkout-summary-container');
    let subtotal = 0;
    cartItems.forEach(item => subtotal += item.product.price * item.qty);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    container.innerHTML = `
        <div class="space-y-2 text-sm text-gray-700 mb-4 pb-4 border-b border-gray-200">
            <div class="flex justify-between"><span>Items:</span><span>$${subtotal.toFixed(2)}</span></div>
            <div class="flex justify-between"><span>Shipping & handling:</span><span>$0.00</span></div>
            <div class="flex justify-between"><span>Total before tax:</span><span>$${subtotal.toFixed(2)}</span></div>
            <div class="flex justify-between"><span>Estimated tax:</span><span>$${tax.toFixed(2)}</span></div>
        </div>
        <div class="flex justify-between text-[#B12704] font-bold text-2xl">
            <span>Order total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
}

function processPayment() {
    if(cartItems.length === 0) return;
    cartItems = []; // clear cart
    updateCartBadge();
    showSuccess();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderGrid();
    renderBuyBox();
});
