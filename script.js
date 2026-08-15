// ==========================================
// BHAGAT ELECTRONICS - E-COMMERCE LOGIC
// ==========================================

// Base products logic tailored for the actual shop inventory
const baseProducts = [
    { name: "High Speed Ceiling Fan 48 Inch", price: 1250, category: "appliances", imageKeyword: "ceilingfan,fan" },
    { name: "Table Fan 400mm", price: 950, category: "appliances", imageKeyword: "tablefan,fan" },
    { name: "Mixer Grinder 3 Jars (750W)", price: 1850, category: "appliances", imageKeyword: "blender,mixer" },
    { name: "Electric Dry Iron Heavy Weight", price: 450, category: "appliances", imageKeyword: "iron,appliance" },
    { name: "LED Bulb 9W (Pack of 4)", price: 250, category: "lighting", imageKeyword: "ledbulb,light" },
    { name: "LED Tube Light 20W", price: 120, category: "lighting", imageKeyword: "tubelight,led" },
    { name: "PVC Insulated Copper Wire 1Sqmm", price: 450, category: "electricals", imageKeyword: "wire,copper" },
    { name: "Modular Switch Board (12 Way)", price: 350, category: "electricals", imageKeyword: "switchboard,electrical" },
    { name: "MCB 32A Double Pole", price: 280, category: "electricals", imageKeyword: "circuitbreaker,electrical" },
    { name: "3 Pin Plug Top 16A", price: 45, category: "electricals", imageKeyword: "electricalplug" },
    { name: "Bluetooth Party Speaker 12 Inch", price: 2500, category: "appliances", imageKeyword: "speaker,party" },
    { name: "Extension Board 4 Socket", price: 220, category: "electricals", imageKeyword: "extensioncord,socket" },
    { name: "Digital Multimeter Tool", price: 180, category: "tools", imageKeyword: "multimeter,tool" },
    { name: "Wire Stripper & Pliers Set", price: 300, category: "tools", imageKeyword: "pliers,tool" },
    { name: "Room Heater Rod Type 1000W", price: 550, category: "appliances", imageKeyword: "heater,radiator" }
];

let allProducts = [];
let displayedCount = 0;
const INITIAL_LOAD = 24;

// Generate 200+ realistic Products from the base categories.
// We use placeholder images like loremflickr linked to electronics/electricals.
const brands = ["Havells Style", "Anchor Type", "Orient Model", "Bajaj Quality", "Syska Standard", "Philips Premium", "Generic", "Local Best"];
let idCounter = 1;

for(let i=0; i < 200; i++){
    const base = baseProducts[i % baseProducts.length];
    const brand = brands[i % brands.length];
    
    // Slight variance in price to look like a full shop layout
    const variantPrice = Math.round(base.price * (1 + (Math.random() * 0.4 - 0.2))); 
    
    // Using loremflickr with random seed to guarantee different images
    const imageUrl = `https://loremflickr.com/300/300/${base.imageKeyword}?random=${i}`;

    allProducts.push({
        id: idCounter++,
        name: `${brand} ${base.name}`,
        price: variantPrice,
        category: base.category,
        image: imageUrl, 
        desc: `High quality ${base.name} from the ${brand} lineup. Durable material, long-lasting performance, and fully tested before sale right here at Bhagat Electronics in Atheha.`
    });
}

// Shuffle array
allProducts.sort(() => Math.random() - 0.5);

const productGrid = document.getElementById("productGrid");
let currentFilter = 'all';

function renderProductsElement(product) {
    const seed = product.name.length;
    const mrp = Math.round(product.price * (1.15 + (seed % 3) * 0.1));
    const saleBadge = (product.id % 5 === 0) ? `<div class="sale-badge" style="background:var(--danger); color:white;">HOT</div>` : ''; 

    return `
        <div class="product-card" onclick="openProductModal(${product.id})">
            ${saleBadge}
            <div class="cat-label">${product.category}</div>
            <div class="product-img">
                <img src="${product.image}" loading="lazy" alt="${product.name}" onerror="this.src='https://loremflickr.com/300/300/hardware'">
            </div>
            <div class="product-title">${product.name}</div>
            <div class="p-pricing">
                <span class="price">₹${product.price.toLocaleString()}</span>
                <span class="org-price">₹${mrp.toLocaleString()}</span>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); openProductModal(${product.id})"><i class="fas fa-shopping-basket"></i> Buy / Details</button>
        </div>
    `;
}

function displayProducts(productList, reset = true){
    if(reset) {
        productGrid.innerHTML = "";
        displayedCount = 0;
    }
    
    if (productList.length === 0) {
        productGrid.innerHTML = `<div style="padding: 40px; text-align: center; grid-column: 1 / -1; font-weight: bold; color: var(--text-dark);">No products found in this category. Please search another item!</div>`;
        document.getElementById('loadMoreBtn').style.display = 'none';
        return;
    }

    const itemsToRender = productList.slice(displayedCount, displayedCount + INITIAL_LOAD);
    
    itemsToRender.forEach(product => {
        productGrid.innerHTML += renderProductsElement(product);
    });

    displayedCount += itemsToRender.length;

    // Handle Load More Btn Visibility
    if(displayedCount >= productList.length) {
        document.getElementById('loadMoreBtn').style.display = 'none';
    } else {
        document.getElementById('loadMoreBtn').style.display = 'inline-block';
    }
}

function loadMoreProducts() {
    filterProducts(currentFilter, false);
}

function filterProducts(category, reset = true){
    currentFilter = category;
    
    document.querySelectorAll('.product-tabs h3').forEach(el => el.classList.remove('active'));
    
    let filtered = allProducts;
    if(category !== "all"){
        filtered = allProducts.filter(p => p.category === category);
    }
    displayProducts(filtered, reset);
}

// Search Feature
document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const val = document.getElementById("searchInput").value.toLowerCase();
    const cat = document.getElementById("searchCategory").value;
    
    let filtered = allProducts;
    if(cat !== 'all') filtered = filtered.filter(p => p.category === cat);
    if(val) filtered = filtered.filter(p => p.name.toLowerCase().includes(val));
    
    currentFilter = cat;
    displayProducts(filtered, true);
    
    // Smooth scroll to grid
    const gridTop = document.querySelector('.product-tabs').offsetTop - 20;
    window.scrollTo({ top: gridTop, behavior: 'smooth' });
});

// INITIAL DISPLAY
displayProducts(allProducts);

// ==========================================
// MODAL UI FUNCTIONS (Product Modal)
// ==========================================
const productModal = document.getElementById("productModal");

function openProductModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if(!product) return;

    const seed = product.name.length;
    const mrp = Math.round(product.price * (1.15 + (seed % 3) * 0.1));

    // Populate Modal Details
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalCat").innerText = product.category;
    document.getElementById("modalTitle").innerText = product.name;
    document.getElementById("modalPrice").innerText = "₹" + product.price.toLocaleString();
    document.getElementById("modalOriginalPrice").innerText = "₹" + mrp.toLocaleString();
    document.getElementById("modalDescText").innerText = product.desc;

    // Set Buy Link (WhatsApp redirect for local shop)
    const whatsappMsg = `Hello Bhagat Electronics! I would like to purchase the following item: *${product.name}* (Price: ₹${product.price.toLocaleString()}). Please let me know its availability.`;
    document.getElementById("modalBuyBtn").href = `https://wa.me/918795391467?text=${encodeURIComponent(whatsappMsg)}`;

    productModal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling
}

// ==========================================
// AUTHENTICATION LOGIC
// ==========================================
const authModal = document.getElementById("authModal");

function openAuthModal(mode) {
    authModal.style.display = "block";
    document.body.style.overflow = "hidden";
    switchAuthMode(mode);
}

function switchAuthMode(mode) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.auth-tab');

    if (mode === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

function handleAuth(event, type) {
    event.preventDefault();
    
    let username = "User";
    
    if(type === 'register') {
        username = document.getElementById("regName").value;
        showToast("Registration successful! Welcome to Bhagat Electronics.");
    } else {
        username = "Member";
        showToast("Login successful. Good to see you!");
    }

    // Close Modal
    closeModal('authModal');
    
    // Clear forms
    document.getElementById("loginForm").reset();
    document.getElementById("registerForm").reset();
}

// ==========================================
// GENERAL UTILS
// ==========================================
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
    document.body.style.overflow = "auto";
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target == productModal) closeModal('productModal');
    if (event.target == authModal) closeModal('authModal');
}

function showToast(message) {
    var toast = document.getElementById("toast");
    toast.innerText = message;
    toast.className = "toast show";
    setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
}