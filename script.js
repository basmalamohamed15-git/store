// ضعي رقم الواتساب الخاص بكِ هنا بصيغة دولية (مثال لمصر: 2010xxxxxxxx)
const STORE_WHATSAPP = "201000000000";

const products = [
    {
        id: 1,
        name: "جاكيت شتوي مبطن أنيق",
        category: "women",
        price: 850,
        oldPrice: 1100,
        discount: "خصم 23%",
        sizes: ["S", "M", "L", "XL"],
        description: "جاكيت مبطن عالي الجودة مقاوم للبرودة بتصميم عصري مريح.",
        image: "https://unsplash.com"
    },
    {
        id: 2,
        name: "سويت شيرت قطن أوفر سايز",
        category: "men",
        price: 450,
        oldPrice: 600,
        discount: "الأكثر مبيعاً",
        sizes: ["M", "L", "XL", "XXL"],
        description: "قطن 100% ناعم ومريح للاستخدام اليومي، لا ينكمش مع الغسيل.",
        image: "https://unsplash.com"
    },
    {
        id: 3,
        name: "فستان كاجوال مريح",
        category: "women",
        price: 620,
        oldPrice: 750,
        discount: "جديد",
        sizes: ["S", "M", "L"],
        description: "قصة انسيابية مريحة بألوان هادئة تناسب الخروجات النهارية.",
        image: "https://unsplash.com"
    },
    {
        id: 4,
        name: "حقيبة يد جلد كلاسيك",
        category: "accessories",
        price: 390,
        oldPrice: 500,
        discount: "خصم 20%",
        sizes: ["مقاس واحد"],
        description: "جلد صناعي فاخر مقاوم للخدش مع مساحة داخلية واسعة.",
        image: "https://unsplash.com"
    }
];

// استرجاع السلة المحفوظة في متصفح العميل حتى لا تضيع عند تحديث الصفحة
let cart = JSON.parse(localStorage.getItem("modaCart")) || [];
let selectedSize = "";

function displayProducts(items) {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = items.map(product => `
        <div class="product-card">
            <span class="badge">${product.discount}</span>
            <img src="${product.image}" alt="${product.name}" class="product-img" onclick="openProductModal(${product.id})">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="price-row">
                    <span class="price">${product.price} ج.م</span>
                    <span class="old-price">${product.oldPrice} ج.م</span>
                </div>
                <button class="add-btn" onclick="openProductModal(${product.id})">اختيار المقاس والشراء</button>
            </div>
        </div>
    `).join("");
}

// فتح نافذة اختيار المقاس وتفاصيل المنتج
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    selectedSize = product.sizes[0]; // اختيار أول مقاس افتراضياً

    const modalBody = document.getElementById("productModalBody");
    modalBody.innerHTML = `
        <img src="${product.image}" style="width:100%; height:220px; object-fit:cover; border-radius:12px; margin-bottom:15px;">
        <h2>${product.name}</h2>
        <p style="color:var(--text-muted); margin: 8px 0;">${product.description}</p>
        <div class="price-row">
            <span class="price">${product.price} ج.م</span>
            <span class="old-price">${product.oldPrice} ج.م</span>
        </div>
        <label style="font-weight:bold;">اختاري المقاس:</label>
        <div class="size-options">
            ${product.sizes.map((size, idx) => `
                <button class="size-btn ${idx === 0 ? 'selected' : ''}" onclick="selectSize('${size}', this)">${size}</button>
            `).join("")}
        </div>
        <button class="checkout-btn" onclick="addToCart(${product.id})">أضيفي إلى السلة 🛒</button>
    `;

    document.getElementById("overlay").style.display = "block";
    document.getElementById("productModal").classList.add("active");
}

function selectSize(size, btn) {
    selectedSize = size;
    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, chosenSize: selectedSize });
    saveAndUpdateCart();
    closeAllModals();
    toggleCart(true);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndUpdateCart();
}

function saveAndUpdateCart() {
    localStorage.setItem("modaCart", JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cartCount").innerText = cart.length;
    const cartItems = document.getElementById("cartItems");
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-msg">السلة فارغة حالياً</p>`;
        document.getElementById("cartTotal").innerText = "0 ج.م";
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <small style="color:var(--primary); font-weight:bold;">المقاس: ${item.chosenSize}</small> | 
                    <small>${item.price} ج.م</small>
                </div>
                <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer; font-weight:bold;">حذف</button>
            </div>
        `;
    }).join("");

    document.getElementById("cartTotal").innerText = `${total} ج.م`;
    document.getElementById("finalTotal").innerText = `${total} ج.م`;
}

function filterCategory(category, btn) {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayProducts(category === "all" ? products : products.filter(p => p.category === category));
}

document.getElementById("searchInput").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    displayProducts(products.filter(p => p.name.toLowerCase().includes(term)));
});

function toggleCart(forceOpen = false) {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    if (forceOpen) {
        sidebar.classList.add("open");
        overlay.style.display = "block";
    } else {
        sidebar.classList.toggle("open");
        overlay.style.display = sidebar.classList.contains("open") ? "block" : "none";
    }
}

function openCheckoutModal() {
    if (cart.length === 0) return alert("السلة فارغة!");
    closeAllModals();
    document.getElementById("overlay").style.display = "block";
    document.getElementById("checkoutModal").classList.add("active");
}

function closeAllModals() {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("productModal").classList.remove("active");
    document.getElementById("checkoutModal").classList.remove("active");
}

// إرسال الطلب مباشرة إلى واتساب المتجر
function submitOrder(e) {
    e.preventDefault();
    const name = document.getElementById("custName").value;
    const phone = document.getElementById("custPhone").value;
    const address = document.getElementById("custAddress").value;
    
    let total = 0;
    let orderDetails = cart.map((item, i) => {
        total += item.price;
        return `${i + 1}. ${item.name} (مقاس: ${item.chosenSize}) - ${item.price} ج.م`;
    }).join("%0A");

    const message = `*طلب جديد من متجر مودا ستور* 🛍️%0A%0A` +
                    `*الاسم:* ${name}%0A` +
                    `*الهاتف:* ${phone}%0A` +
                    `*العنوان:* ${address}%0A%0A` +
                    `*المنتجات:*%0A${orderDetails}%0A%0A` +
                    `*الإجمالي:* ${total} ج.م`;

    // تفريغ السلة بعد الطلب
    cart = [];
    saveAndUpdateCart();
    closeAllModals();

    // فتح واتساب بالرسالة الجاهزة
    window.open(`https://wa.me{STORE_WHATSAPP}?text=${message}`, "_blank");
}

// التشغيل المبدئي
displayProducts(products);
updateCartUI();
