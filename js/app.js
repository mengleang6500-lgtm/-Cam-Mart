let products = [
    { id: 1, barcode: "8934673120011", name: "Coca-Cola 330ml", category: "Beverages", price: 1.00, stock: 25, image: "img - Copy/Coca.jpg" },
    { id: 2, barcode: "8934673120012", name: "Mineral Water 500ml", category: "Beverages", price: 0.60, stock: 8, image: "img - Copy/Water.avif" },
    { id: 3, barcode: "8934673120013", name: "Fresh Milk 1L", category: "Dairy", price: 3.20, stock: 15, image: "img - Copy/So Natural Milk.jpg" },
    { id: 4, barcode: "8934673120014", name: "Potato Chips 70g", category: "Snacks", price: 1.50, stock: 30, image: "img - Copy/Potato Chip.jpg" },
    { id: 5, barcode: "8934673120015", name: "Apple", category: "Fruits", price: 4.50, stock: 6, image: "img - Copy/Apple.jpg" },
    { id: 6, barcode: "8934673120016", name: "Banana", category: "Fruits", price: 2.50, stock: 20, image: "img - Copy/Bananas.jpg" },
    { id: 7, barcode: "8934673120017", name: "Dishwashing Liquid", category: "Household", price: 2.80, stock: 12, image: "img - Copy/Dishwashing Liquid.jpg" },
    { id: 8, barcode: "8934673120018", name: "Yogurt", category: "Dairy", price: 0.80, stock: 4, image: "img - Copy/Yogurt.jpg" },
    { id: 9, barcode: "8934673120019", name: "Bia Hanoi", category: "Beverages", price: 1.20, stock: 24, image: "img - Copy/Bia Hanoi.jpg" },
    { id: 10, barcode: "8934673120020", name: "Bia Saigon", category: "Beverages", price: 1.20, stock: 24, image: "img - Copy/Bia Saigon.jpg" },
    { id: 11, barcode: "8934673120021", name: "Butter", category: "Dairy", price: 2.80, stock: 12, image: "img - Copy/butter.jpg" },
    { id: 12, barcode: "8934673120022", name: "Carrot", category: "Vegetables", price: 1.50, stock: 20, image: "img - Copy/carrot.png" },
    { id: 13, barcode: "8934673120023", name: "Cheese", category: "Dairy", price: 3.50, stock: 10, image: "img - Copy/cheese.jpg" },
    { id: 14, barcode: "8934673120024", name: "Chocolate", category: "Snacks", price: 1.50, stock: 20, image: "img - Copy/chocolate.jpg" },
    { id: 15, barcode: "8934673120025", name: "Cookie", category: "Snacks", price: 1.50, stock: 20, image: "img - Copy/Cookies.jpg" },
    { id: 16, barcode: "8934673120026", name: "Crackers", category: "Snacks", price: 1.20, stock: 20, image: "img - Copy/Crackers.jpg" },
    { id: 17, barcode: "8934673120027", name: "Dragon Fruit", category: "Fruits", price: 3.00, stock: 15, image: "img - Copy/Dragon Fruit.jpg" },
    { id: 18, barcode: "8934673120028", name: "Grape", category: "Fruits", price: 4.00, stock: 15, image: "img - Copy/Grape.jpg" },
    { id: 19, barcode: "8934673120029", name: "Greenfield Milk", category: "Dairy", price: 3.50, stock: 12, image: "img - Copy/Greenfield Milk.jpg" },
    { id: 20, barcode: "8934673120030", name: "Jinro", category: "Beverages", price: 5.00, stock: 10, image: "img - Copy/Jinro.jpg" },
    { id: 21, barcode: "8934673120031", name: "KitKat", category: "Snacks", price: 1.50, stock: 20, image: "img - Copy/KitKat.jpg" },
    { id: 22, barcode: "8934673120032", name: "Mango", category: "Fruits", price: 3.50, stock: 15, image: "img - Copy/Mango.jpg" },
    { id: 23, barcode: "8934673120033", name: "Onion", category: "Vegetables", price: 1.20, stock: 20, image: "img - Copy/Onion.jpg" },
    { id: 24, barcode: "8934673120034", name: "Orange", category: "Fruits", price: 1.80, stock: 20, image: "img - Copy/Oranges.jpg" },
    { id: 25, barcode: "8934673120035", name: "Oreo", category: "Snacks", price: 1.50, stock: 20, image: "img - Copy/Oreo.jpg" },
    { id: 26, barcode: "8934673120036", name: "Papaya", category: "Fruits", price: 2.50, stock: 15, image: "img - Copy/Papayas.jpg" },
    { id: 27, barcode: "8934673120037", name: "Pepsi", category: "Beverages", price: 1.00, stock: 30, image: "img - Copy/Pepsi.jpg" },
    { id: 28, barcode: "8934673120038", name: "Pineapple", category: "Fruits", price: 2.50, stock: 15, image: "img - Copy/Pine Apple.jpg" },
    { id: 29, barcode: "8934673120039", name: "Popcorn Chips", category: "Snacks", price: 1.50, stock: 20, image: "img - Copy/Popcorn.jpg" },
    { id: 30, barcode: "8934673120040", name: "Potato", category: "Vegetables", price: 1.20, stock: 25, image: "img - Copy/potatoes.jpg" },
    { id: 31, barcode: "8934673120041", name: "Red Bull", category: "Beverages", price: 1.50, stock: 24, image: "img - Copy/Red Bull.jpg" },
    { id: 32, barcode: "8934673120042", name: "Red Sting", category: "Beverages", price: 1.00, stock: 24, image: "img - Copy/Red Sting.jpg" },
    { id: 33, barcode: "8934673120043", name: "Yellow Sting", category: "Beverages", price: 1.00, stock: 24, image: "img - Copy/Yellow Sting.jpg" },
    { id: 34, barcode: "8934673120044", name: "Rice", category: "Groceries", price: 2.00, stock: 20, image: "img - Copy/Rice.jpg" },
    { id: 35, barcode: "8934673120045", name: "Salt", category: "Groceries", price: 0.50, stock: 30, image: "img - Copy/Salt.jpg" },
    { id: 36, barcode: "8934673120046", name: "Shampoo", category: "Household", price: 4.00, stock: 12, image: "img - Copy/Shampoo.jpg" },
    { id: 37, barcode: "8934673120047", name: "Singha Beer", category: "Beverages", price: 1.50, stock: 24, image: "img - Copy/SINGHA BIA.jpg" },
    { id: 38, barcode: "8934673120048", name: "So Natural Milk", category: "Dairy", price: 3.00, stock: 12, image: "img - Copy/So Natural Milk.jpg" },
    { id: 39, barcode: "8934673120049", name: "Sprite", category: "Beverages", price: 1.00, stock: 30, image: "img - Copy/Sprite.jpg" },
    { id: 40, barcode: "8934673120050", name: "Strawberry", category: "Fruits", price: 4.00, stock: 12, image: "img - Copy/Strawberry.jpg" },
    { id: 41, barcode: "8934673120051", name: "The True Milk", category: "Dairy", price: 3.20, stock: 12, image: "img - Copy/The True Milk.png" },
    { id: 42, barcode: "8934673120052", name: "Watermelon", category: "Fruits", price: 3.00, stock: 10, image: "img - Copy/Water Melon.jpg" },
    { id: 43, barcode: "8934673120053", name: "Tomato", category: "Vegetables", price: 1.50, stock: 20, image: "img - Copy/tomato.jpg" }
];

// ============================================================
// CAM-MART POS - PRODUCT, INVENTORY, CUSTOMER & SALES MODULES
// Data is stored in this browser using localStorage.
// ============================================================

let cart = [];
let selectedCategory = "All";
let sales = [];
let customers = [
    { id: 1, name: "Walk-in Customer", phone: "", email: "" }
];
let stockMovements = [];
let invoiceCounter = 1001;
let toastTimer;

const $ = selector => document.querySelector(selector);
const money = amount => "$" + Number(amount || 0).toFixed(2);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// -------------------- LOCAL STORAGE --------------------

function loadSavedData() {
    try {
        const savedProducts = JSON.parse(localStorage.getItem("camMartProducts") || "null");
        const savedSales = JSON.parse(localStorage.getItem("camMartSales") || "[]");
        const savedCustomers = JSON.parse(localStorage.getItem("camMartCustomers") || "null");
        const savedMovements = JSON.parse(localStorage.getItem("camMartStockMovements") || "[]");
        const savedInvoice = localStorage.getItem("camMartInvoice");

        // Support both the earlier stock-only format and full product records.
        if (Array.isArray(savedProducts)) {
            savedProducts.forEach(saved => {
                const product = products.find(p => p.id === saved.id);
                if (!product) return;

                if (Number.isFinite(Number(saved.stock))) {
                    product.stock = Number(saved.stock);
                }
                if (savedProducts.some(item => item.id === saved.id && item.name)) {
                    Object.assign(product, saved);
                }
            });
        }

        if (Array.isArray(savedSales)) {
            sales = savedSales.map(sale => ({
                ...sale,
                date: new Date(sale.date),
                items: Array.isArray(sale.items) ? sale.items : []
            }));
        }

        if (Array.isArray(savedCustomers) && savedCustomers.length) {
            customers = savedCustomers;
        }

        if (Array.isArray(savedMovements)) {
            stockMovements = savedMovements.map(m => ({
                ...m,
                date: new Date(m.date)
            }));
        }

        if (savedInvoice !== null) {
            invoiceCounter = Math.max(1001, Number(savedInvoice) || 1001);
        }
    } catch (error) {
        console.error("Cam-Mart data could not be loaded:", error);
        showToast("Some saved data could not be loaded.");
    }
}

function saveData() {
    try {
        localStorage.setItem("camMartProducts", JSON.stringify(products));
        localStorage.setItem("camMartSales", JSON.stringify(sales));
        localStorage.setItem("camMartCustomers", JSON.stringify(customers));
        localStorage.setItem("camMartStockMovements", JSON.stringify(stockMovements));
        localStorage.setItem("camMartInvoice", String(invoiceCounter));
        return true;
    } catch (error) {
        console.error("Cam-Mart data could not be saved:", error);
        showToast("Could not save data. Browser storage may be full.");
        return false;
    }
}

loadSavedData();

// -------------------- NAVIGATION --------------------

const pageInfo = {
    dashboard: ["Dashboard", "Welcome back! Here's your store overview."],
    pos: ["Point of Sale", "Scan products and process customer purchases."],
    products: ["Products", "Add, edit and manage supermarket products."],
    inventory: ["Inventory", "Monitor stock levels and record restocking."],
    sales: ["Sales History", "Review completed transactions."],
    customers: ["Customers", "Manage your customer information."],
    reports: ["Reports", "Review daily, weekly and monthly sales."],
    settings: ["Settings", "Manage your store preferences."]
};

function navigate(page) {
    if (!pageInfo[page]) return;

    const isDashboard = page === "dashboard";
    const isPOS = page === "pos";

    $("#dashboard-page").classList.toggle("hidden", !isDashboard);
    $("#pos-page").classList.toggle("hidden", !isPOS);
    $("#management-page").classList.toggle("hidden", isDashboard || isPOS);

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    $("#page-title").textContent = pageInfo[page][0];
    $("#page-subtitle").textContent = pageInfo[page][1];

    if (!isDashboard && !isPOS) renderManagementPage(page);
    if (isDashboard) renderDashboard();
    if (isPOS) {
        renderProducts();
        renderCart();
        setTimeout(() => $("#product-search").focus(), 100);
    }
}

document.querySelectorAll("[data-page]").forEach(element => {
    element.addEventListener("click", event => {
        event.preventDefault();
        navigate(element.dataset.page);
    });
});

$("#new-sale").addEventListener("click", () => navigate("pos"));

// -------------------- PRODUCT DISPLAY & BARCODE --------------------

function renderProducts() {
    const search = $("#product-search").value.trim().toLowerCase();

    const filtered = products.filter(product => {
        const matchesCategory = selectedCategory === "All" ||
            product.category === selectedCategory;
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            String(product.barcode).includes(search);
        return matchesCategory && matchesSearch;
    });

    $("#product-grid").innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-image">
                ${product.image
                    ? `
                        <img class="product-image-bg"
                             src="${escapeHTML(product.image)}"
                             alt=""
                             aria-hidden="true">
                        <img class="product-image-main"
                             src="${escapeHTML(product.image)}"
                             alt="${escapeHTML(product.name)}">
                      `
                    : `<span class="image-missing">No image</span>`}
            </div>
            <span class="product-category">${escapeHTML(product.category)}</span>
            <h3>${escapeHTML(product.name)}</h3>
            <span class="product-stock">${product.stock} in stock</span>
            <div class="product-bottom">
                <span class="product-price">${money(product.price)}</span>
                <button class="add-product" data-add="${product.id}"
                    ${product.stock <= 0 ? "disabled" : ""}
                    aria-label="Add ${escapeHTML(product.name)}">
                    <i class="bx bx-plus"></i>
                </button>
            </div>
        </article>
    `).join("") || "<p>No products found.</p>";

    $("#product-grid").querySelectorAll("img").forEach(img => {
        img.addEventListener("error", () => {
            // The blurred background is decorative; remove it if it fails.
            if (img.classList.contains("product-image-bg")) {
                img.remove();
                return;
            }

            const fallback = document.createElement("span");
            fallback.className = "image-missing";
            fallback.textContent = "Image unavailable";
            img.replaceWith(fallback);
        }, { once: true });
    });
}

$("#product-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(Number(button.dataset.add));
});

$("#product-search").addEventListener("input", renderProducts);

$("#product-search").addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    event.preventDefault();

    const barcode = event.target.value.trim();
    if (!barcode) return;

    const product = products.find(p => String(p.barcode).trim() === barcode);
    if (product) {
        addToCart(product.id);
        event.target.value = "";
        renderProducts();
    } else {
        showToast("No product found for barcode: " + barcode);
    }
});

$("#barcode-focus").addEventListener("click", () => $("#product-search").focus());

$("#category-list").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    selectedCategory = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach(chip => {
        chip.classList.toggle("active", chip === button);
    });
    renderProducts();
});
// -------------------- CART --------------------

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const item = cart.find(i => i.id === productId);
    const currentQuantity = item ? item.quantity : 0;

    if (currentQuantity >= product.stock) {
        showToast("Not enough stock available.");
        return;
    }

    if (item) {
        item.quantity++;
        item.price = product.price;
        item.name = product.name;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    renderCart();
    showToast(`${product.name} added to cart.`);
}

function changeQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    const product = products.find(p => p.id === productId);
    if (!item || !product) return;

    const nextQuantity = item.quantity + change;
    if (nextQuantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    } else if (nextQuantity <= product.stock) {
        item.quantity = nextQuantity;
    } else {
        showToast("Not enough stock available.");
    }
    renderCart();
}

function getSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getDiscount() {
    const value = Number($("#discount").value) || 0;
    return Math.max(0, Math.min(value, getSubtotal()));
}

function getTotal() {
    return Math.max(0, getSubtotal() - getDiscount());
}

function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    $("#cart-count").textContent = count;

    if (!cart.length) {
        $("#cart-items").innerHTML = `
            <div class="empty-cart">
                <i class="bx bx-cart"></i>
                <p>Your cart is empty</p>
                <small>Add products to start a sale</small>
            </div>`;
    } else {
        $("#cart-items").innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong>${escapeHTML(item.name)}</strong>
                    <small>${money(item.price)} each</small>
                    <div class="quantity-control">
                        <button data-quantity="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button>
                        <span>${item.quantity}</span>
                        <button data-quantity="${item.id}" data-change="1" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <span class="cart-item-total">${money(item.price * item.quantity)}</span>
            </div>
        `).join("");
    }

    $("#subtotal").textContent = money(getSubtotal());
    $("#total").textContent = money(getTotal());
    $("#checkout").disabled = cart.length === 0;
}

$("#cart-items").addEventListener("click", event => {
    const button = event.target.closest("[data-quantity]");
    if (button) {
        changeQuantity(Number(button.dataset.quantity), Number(button.dataset.change));
    }
});

$("#discount").addEventListener("input", renderCart);

$("#clear-cart").addEventListener("click", () => {
    if (!cart.length) return;
    cart = [];
    $("#discount").value = 0;
    renderCart();
    showToast("Cart cleared.");
});

// -------------------- CUSTOMER MANAGEMENT --------------------

function updateCustomerSelect() {
    const select = $("#customer-select");
    if (!select) return;

    const currentValue = select.value;
    select.innerHTML = customers.map(customer => `
        <option value="${customer.id}">${escapeHTML(customer.name)}</option>
    `).join("");

    if (customers.some(c => String(c.id) === currentValue)) {
        select.value = currentValue;
    } else {
        select.value = String(customers[0]?.id ?? 1);
    }
}

function customerForm(customer = null) {
    const editing = Boolean(customer);
    return `
        <form id="customer-form" class="management-form">
            <h3>${editing ? "Edit Customer" : "Add New Customer"}</h3>
            <input type="hidden" name="id" value="${editing ? customer.id : ""}">

            <div class="form-field">
                <label>Customer Name</label>
                <input name="name" required maxlength="100"
                    value="${editing ? escapeHTML(customer.name) : ""}"
                    placeholder="Enter customer name">
            </div>
            <div class="form-field">
                <label>Phone Number</label>
                <input name="phone" maxlength="30"
                    value="${editing ? escapeHTML(customer.phone) : ""}"
                    placeholder="Enter phone number">
            </div>
            <div class="form-field">
                <label>Email Address</label>
                <input name="email" type="email" maxlength="120"
                    value="${editing ? escapeHTML(customer.email) : ""}"
                    placeholder="Enter email address">
            </div>
            <div class="form-actions">
                <button class="primary-button" type="submit">Save Customer</button>
                <button class="secondary-button" type="button" data-action="cancel-form">Cancel</button>
            </div>
        </form>`;
}

function saveCustomer(form) {
    const data = new FormData(form);
    const id = data.get("id") ? Number(data.get("id")) : null;
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();

    if (!name) {
        showToast("Customer name is required.");
        return;
    }

    if (id) {
        const customer = customers.find(c => c.id === id);
        if (!customer) return;
        Object.assign(customer, { name, phone, email });
    } else {
        customers.push({
            id: Math.max(0, ...customers.map(c => Number(c.id) || 0)) + 1,
            name, phone, email
        });
    }

    saveData();
    updateCustomerSelect();
    renderManagementPage("customers");
    showToast("Customer saved successfully.");
}

function deleteCustomer(id) {
    if (id === 1) {
        showToast("The Walk-in Customer cannot be deleted.");
        return;
    }

    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    if (!confirm(`Delete customer "${customer.name}"?`)) return;

    customers = customers.filter(c => c.id !== id);
    saveData();
    updateCustomerSelect();
    renderManagementPage("customers");
    showToast("Customer deleted.");
}

// -------------------- PRODUCT MANAGEMENT --------------------

const productCategories = [
    "Beverages", "Dairy", "Snacks", "Fruits",
    "Vegetables", "Groceries", "Household"
];

function productForm(product = null) {
    const editing = Boolean(product);
    return `
        <form id="product-form" class="management-form">
            <h3>${editing ? "Edit Product" : "Add New Product"}</h3>
            <input type="hidden" name="id" value="${editing ? product.id : ""}">

            <div class="form-field">
                <label>Product Name</label>
                <input name="name" required maxlength="100"
                    value="${editing ? escapeHTML(product.name) : ""}"
                    placeholder="Enter product name">
            </div>
            <div class="form-field">
                <label>Barcode</label>
                <input name="barcode" required maxlength="50"
                    value="${editing ? escapeHTML(product.barcode) : ""}"
                    placeholder="Enter unique barcode">
            </div>
            <div class="form-field">
                <label>Category</label>
                <select name="category" required>
                    ${productCategories.map(category => `
                        <option value="${category}"
                            ${editing && product.category === category ? "selected" : ""}>
                            ${category}
                        </option>
                    `).join("")}
                </select>
            </div>
            <div class="form-field">
                <label>Price ($)</label>
                <input name="price" type="number" min="0.01" step="0.01" required
                    value="${editing ? Number(product.price).toFixed(2) : ""}">
            </div>
            <div class="form-field">
                <label>Stock Quantity</label>
                <input name="stock" type="number" min="0" step="1" required
                    value="${editing ? product.stock : 0}">
            </div>
            <div class="form-field">
                <label>Image Path</label>
                <input name="image" maxlength="255"
                    value="${editing ? escapeHTML(product.image || "") : ""}"
                    placeholder="img - Copy/Product.jpg">
            </div>
            <div class="form-actions">
                <button class="primary-button" type="submit">
                    ${editing ? "Save Changes" : "Add Product"}
                </button>
                <button class="secondary-button" type="button" data-action="cancel-form">Cancel</button>
            </div>
        </form>`;
}

function saveProduct(form) {
    const data = new FormData(form);
    const id = data.get("id") ? Number(data.get("id")) : null;
    const name = String(data.get("name") || "").trim();
    const barcode = String(data.get("barcode") || "").trim();
    const category = String(data.get("category") || "");
    const price = Number(data.get("price"));
    const stock = Number(data.get("stock"));
    const image = String(data.get("image") || "").trim();

    if (!name || !barcode || !productCategories.includes(category) ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0) {
        showToast("Please enter valid product information.");
        return;
    }

    const duplicate = products.find(p =>
        String(p.barcode).toLowerCase() === barcode.toLowerCase() && p.id !== id
    );
    if (duplicate) {
        showToast("This barcode is already used by another product.");
        return;
    }

    if (id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const oldStock = product.stock;
        Object.assign(product, { name, barcode, category, price, stock, image });

        if (oldStock !== stock) {
            stockMovements.unshift({
                id: Date.now(),
                productId: product.id,
                productName: product.name,
                type: stock > oldStock ? "Adjustment +" : "Adjustment -",
                quantity: Math.abs(stock - oldStock),
                date: new Date(),
                note: "Stock changed while editing product"
            });
        }
        showToast("Product updated successfully.");
    } else {
        const newId = Math.max(0, ...products.map(p => Number(p.id) || 0)) + 1;
        products.push({ id: newId, name, barcode, category, price, stock, image });

        if (stock > 0) {
            stockMovements.unshift({
                id: Date.now(),
                productId: newId,
                productName: name,
                type: "Opening stock",
                quantity: stock,
                date: new Date(),
                note: "New product"
            });
        }
        showToast("New product added successfully.");
    }

    // Keep cart prices/names in sync with edited product information.
    cart.forEach(item => {
        const updated = products.find(p => p.id === item.id);
        if (updated) {
            item.name = updated.name;
            item.price = updated.price;
        }
    });

    saveData();
    renderProducts();
    renderCart();
    renderDashboard();
    renderManagementPage("products");
}

function deleteProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    if (cart.some(item => item.id === id)) {
        showToast("Remove this product from the current cart before deleting it.");
        return;
    }

    if (!confirm(`Delete "${product.name}" from the product catalog?`)) return;

    products = products.filter(p => p.id !== id);
    saveData();
    renderProducts();
    renderDashboard();
    renderManagementPage("products");
    showToast("Product deleted.");
}
// -------------------- INVENTORY / RESTOCK --------------------

function restockProduct(id, quantity, note = "") {
    const product = products.find(p => p.id === id);
    const amount = Number(quantity);

    if (!product) return;
    if (!Number.isInteger(amount) || amount <= 0) {
        showToast("Enter a whole-number restock quantity greater than zero.");
        return;
    }

    product.stock += amount;
    stockMovements.unshift({
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        type: "Restock",
        quantity: amount,
        date: new Date(),
        note: note.trim() || "Manual restock"
    });

    saveData();
    renderProducts();
    renderDashboard();
    renderManagementPage("inventory");
    showToast(`${product.name}: ${amount} units added.`);
}

// -------------------- SALES REPORTS --------------------

function getReportRange(period) {
    const now = new Date();
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);

    if (period === "weekly") {
        const daysSinceMonday = (now.getDay() + 6) % 7;
        start.setDate(now.getDate() - daysSinceMonday);
    } else if (period === "monthly") {
        start.setDate(1);
    }

    const end = new Date(start);
    if (period === "daily") end.setDate(start.getDate() + 1);
    else if (period === "weekly") end.setDate(start.getDate() + 7);
    else end.setMonth(start.getMonth() + 1);

    return { start, end };
}

function renderReports(period = "daily") {
    const { start, end } = getReportRange(period);
    const filteredSales = sales.filter(sale => {
        const date = new Date(sale.date);
        return date >= start && date < end;
    });

    const revenue = filteredSales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
    const transactionCount = filteredSales.length;
    const itemsSold = filteredSales.reduce((sum, sale) =>
        sum + (sale.items || []).reduce((n, item) => n + Number(item.quantity || 0), 0), 0
    );
    const averageSale = transactionCount ? revenue / transactionCount : 0;

    $("#management-content").innerHTML = `
        <div class="report-filters">
            <button data-period="daily" class="${period === "daily" ? "active" : ""}">Daily</button>
            <button data-period="weekly" class="${period === "weekly" ? "active" : ""}">Weekly</button>
            <button data-period="monthly" class="${period === "monthly" ? "active" : ""}">Monthly</button>
        </div>

        <p class="report-period">
            ${start.toLocaleDateString()} – ${new Date(end.getTime() - 1).toLocaleDateString()}
        </p>

        <div class="report-cards">
            <article class="report-card"><span>Total Revenue</span><h2>${money(revenue)}</h2></article>
            <article class="report-card"><span>Transactions</span><h2>${transactionCount}</h2></article>
            <article class="report-card"><span>Items Sold</span><h2>${itemsSold}</h2></article>
            <article class="report-card"><span>Average Sale</span><h2>${money(averageSale)}</h2></article>
        </div>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Payment</th><th>Total</th></tr>
                </thead>
                <tbody>
                    ${filteredSales.map(sale => `
                        <tr>
                            <td>${escapeHTML(sale.invoice)}</td>
                            <td>${new Date(sale.date).toLocaleString()}</td>
                            <td>${escapeHTML(sale.customer || "Walk-in Customer")}</td>
                            <td>${escapeHTML(sale.method)}</td>
                            <td>${money(sale.total)}</td>
                        </tr>
                    `).join("") || `<tr><td colspan="5">No sales recorded for this period.</td></tr>`}
                </tbody>
            </table>
        </div>`;
}

// -------------------- MANAGEMENT PAGE RENDERING --------------------

function renderManagementPage(page) {
    const content = $("#management-content");
    const title = $("#management-title");
    const description = $("#management-description");

    if (page === "products") {
        title.textContent = "Product Management";
        description.textContent = "Add, edit, search and delete products.";

        content.innerHTML = `
            <div class="management-toolbar">
                <input id="product-table-search" type="search" placeholder="Search name or barcode...">
                <button class="primary-button" data-action="add-product">+ Add New Product</button>
            </div>
            <div id="management-form-area"></div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Product</th><th>Barcode</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                    <tbody id="products-table-body">${productRows(products)}</tbody>
                </table>
            </div>`;
    } else if (page === "inventory") {
        title.textContent = "Inventory Management";
        description.textContent = "Check stock levels, restock products and review stock movements.";

        content.innerHTML = `
            <div class="inventory-summary">
                <div><span>Total products</span><strong>${products.length}</strong></div>
                <div><span>Low stock (10 or less)</span><strong>${products.filter(p => p.stock > 0 && p.stock <= 10).length}</strong></div>
                <div><span>Out of stock</span><strong>${products.filter(p => p.stock === 0).length}</strong></div>
            </div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Product</th><th>Barcode</th><th>Stock</th><th>Status</th><th>Add Quantity</th><th>Note</th><th>Action</th></tr></thead>
                    <tbody>
                        ${products.map(p => `
                            <tr>
                                <td>${escapeHTML(p.name)}</td>
                                <td>${escapeHTML(p.barcode)}</td>
                                <td>${p.stock}</td>
                                <td><span class="status-badge ${p.stock === 0 ? "status-cancelled" : p.stock <= 10 ? "status-pending" : "status-completed"}">
                                    ${p.stock === 0 ? "Out of stock" : p.stock <= 10 ? "Low stock" : "In stock"}
                                </span></td>
                                <td><input class="restock-input" id="restock-${p.id}" type="number" min="1" step="1" placeholder="Qty"></td>
                                <td><input class="restock-input restock-note" id="restock-note-${p.id}" type="text" placeholder="Optional note"></td>
                                <td><button class="small-action" data-action="restock" data-id="${p.id}">Restock</button></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>

            <h3 class="subsection-title">Recent Stock Movements</h3>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Quantity</th><th>Note</th></tr></thead>
                    <tbody>
                        ${stockMovements.slice(0, 20).map(m => `
                            <tr>
                                <td>${new Date(m.date).toLocaleString()}</td>
                                <td>${escapeHTML(m.productName)}</td>
                                <td>${escapeHTML(m.type)}</td>
                                <td>${m.quantity}</td>
                                <td>${escapeHTML(m.note)}</td>
                            </tr>
                        `).join("") || `<tr><td colspan="5">No stock movements recorded yet.</td></tr>`}
                    </tbody>
                </table>
            </div>`;
    } else if (page === "sales") {
        title.textContent = "Sales History";
        description.textContent = "Review all completed transactions.";

        content.innerHTML = `
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Items</th><th>Payment</th><th>Total</th></tr></thead>
                    <tbody>
                        ${sales.map(s => `
                            <tr>
                                <td>${escapeHTML(s.invoice)}</td>
                                <td>${new Date(s.date).toLocaleString()}</td>
                                <td>${escapeHTML(s.customer || "Walk-in Customer")}</td>
                                <td>${(s.items || []).reduce((sum, i) => sum + Number(i.quantity || 0), 0)}</td>
                                <td>${escapeHTML(s.method)}</td>
                                <td>${money(s.total)}</td>
                            </tr>
                        `).join("") || `<tr><td colspan="6">No sales yet.</td></tr>`}
                    </tbody>
                </table>
            </div>`;
    } else if (page === "customers") {
        title.textContent = "Customer Management";
        description.textContent = "Add, edit and manage customer information.";

        content.innerHTML = `
            <div class="management-toolbar">
                <input id="customer-table-search" type="search" placeholder="Search customer name or phone...">
                <button class="primary-button" data-action="add-customer">+ Add Customer</button>
            </div>
            <div id="management-form-area"></div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Actions</th></tr></thead>
                    <tbody id="customers-table-body">${customerRows(customers)}</tbody>
                </table>
            </div>`;
    } else if (page === "reports") {
        title.textContent = "Sales Reports";
        description.textContent = "View daily, weekly and monthly sales performance.";
        renderReports("daily");
    } else {
        title.textContent = "Store Settings";
        description.textContent = "Cam-Mart store information and application settings.";
        content.innerHTML = `
            <div class="settings-panel">
                <h3>Cam-Mart POS</h3>
                <p>Store management and point-of-sale system.</p>
                <p><strong>Current data storage:</strong> Browser localStorage</p>
                <p><strong>Future backend:</strong> Java Spring Boot + MySQL</p>
                <p class="muted-note">Export or back up your data before clearing browser storage.</p>
                <button class="secondary-button" data-action="export-data">Export Backup (JSON)</button>
            </div>`;
    }
}

function productRows(list) {
    return list.map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${escapeHTML(p.barcode)}</td>
            <td>${escapeHTML(p.category)}</td>
            <td>${money(p.price)}</td>
            <td>${p.stock}</td>
            <td class="action-cell">
                <button class="small-action" data-action="edit-product" data-id="${p.id}">Edit</button>
                <button class="small-action danger-action" data-action="delete-product" data-id="${p.id}">Delete</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="6">No products found.</td></tr>`;
}

function customerRows(list) {
    return list.map(c => `
        <tr>
            <td>${escapeHTML(c.name)}</td>
            <td>${escapeHTML(c.phone)}</td>
            <td>${escapeHTML(c.email)}</td>
            <td class="action-cell">
                <button class="small-action" data-action="edit-customer" data-id="${c.id}">Edit</button>
                ${c.id !== 1 ? `<button class="small-action danger-action" data-action="delete-customer" data-id="${c.id}">Delete</button>` : ""}
            </td>
        </tr>
    `).join("") || `<tr><td colspan="4">No customers found.</td></tr>`;
}
// -------------------- MANAGEMENT EVENTS --------------------

$("#management-content").addEventListener("click", event => {
    const button = event.target.closest("[data-action], [data-period]");
    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "add-product") {
        $("#management-form-area").innerHTML = productForm();
    } else if (action === "edit-product") {
        const product = products.find(p => p.id === id);
        if (product) $("#management-form-area").innerHTML = productForm(product);
    } else if (action === "delete-product") {
        deleteProduct(id);
    } else if (action === "cancel-form") {
        const area = $("#management-form-area");
        if (area) area.innerHTML = "";
    } else if (action === "restock") {
        const quantity = $(`#restock-${id}`)?.value;
        const note = $(`#restock-note-${id}`)?.value || "";
        restockProduct(id, quantity, note);
    } else if (action === "add-customer") {
        $("#management-form-area").innerHTML = customerForm();
    } else if (action === "edit-customer") {
        const customer = customers.find(c => c.id === id);
        if (customer) $("#management-form-area").innerHTML = customerForm(customer);
    } else if (action === "delete-customer") {
        deleteCustomer(id);
    } else if (action === "export-data") {
        exportBackup();
    } else if (button.dataset.period) {
        renderReports(button.dataset.period);
    }
});

$("#management-content").addEventListener("submit", event => {
    if (event.target.id === "product-form") {
        event.preventDefault();
        saveProduct(event.target);
    } else if (event.target.id === "customer-form") {
        event.preventDefault();
        saveCustomer(event.target);
    }
});

$("#management-content").addEventListener("input", event => {
    if (event.target.id === "product-table-search") {
        const q = event.target.value.trim().toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(q) || String(p.barcode).toLowerCase().includes(q)
        );
        $("#products-table-body").innerHTML = productRows(filtered);
    }

    if (event.target.id === "customer-table-search") {
        const q = event.target.value.trim().toLowerCase();
        const filtered = customers.filter(c =>
            c.name.toLowerCase().includes(q) || String(c.phone).toLowerCase().includes(q)
        );
        $("#customers-table-body").innerHTML = customerRows(filtered);
    }
});

// -------------------- PAYMENT & RECEIPT --------------------

$("#checkout").addEventListener("click", () => {
    if (!cart.length) return;
    $("#payment-total").textContent = money(getTotal());
    $("#cash-received").value = "";
    $("#change-due").textContent = money(0);
    $("#payment-modal").classList.remove("hidden");
    updatePaymentMethod();
});

$("#close-payment").addEventListener("click", () => {
    $("#payment-modal").classList.add("hidden");
});

$("#payment-method").addEventListener("change", updatePaymentMethod);

function updatePaymentMethod() {
    const isCash = $("#payment-method").value === "Cash";
    $("#cash-section").classList.toggle("hidden", !isCash);
}

$("#cash-received").addEventListener("input", () => {
    const received = Number($("#cash-received").value) || 0;
    $("#change-due").textContent = money(Math.max(0, received - getTotal()));
});

$("#confirm-payment").addEventListener("click", () => {
    if (!cart.length) return;

    const method = $("#payment-method").value;
    const total = getTotal();
    const received = Number($("#cash-received").value) || 0;

    if (method === "Cash" && received < total) {
        showToast("Cash received is less than the total.");
        return;
    }

    for (const item of cart) {
        const product = products.find(p => p.id === item.id);
        if (!product || product.stock < item.quantity) {
            showToast(`Insufficient stock for ${item.name}.`);
            return;
        }
    }

    const customerId = Number($("#customer-select").value) || 1;
    const customer = customers.find(c => c.id === customerId) || customers[0];

    const sale = {
        invoice: `INV-${invoiceCounter++}`,
        date: new Date(),
        items: cart.map(item => ({ ...item })),
        subtotal: getSubtotal(),
        discount: getDiscount(),
        total,
        method,
        received: method === "Cash" ? received : total,
        change: method === "Cash" ? received - total : 0,
        customerId: customer.id,
        customer: customer.name
    };

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        product.stock -= item.quantity;

        stockMovements.unshift({
            id: Date.now() + product.id,
            productId: product.id,
            productName: product.name,
            type: "Sale",
            quantity: item.quantity,
            date: new Date(),
            note: sale.invoice
        });
    });

    sales.unshift(sale);
    cart = [];
    $("#discount").value = 0;

    saveData();
    renderCart();
    renderProducts();
    renderDashboard();

    $("#payment-modal").classList.add("hidden");
    showReceipt(sale);
    showToast("Payment completed successfully.");
});

function showReceipt(sale) {
    $("#receipt-content").innerHTML = `
        <div class="receipt">
            <h2>Cam-Mart</h2>
            <p>Supermarket & Grocery</p>
            <p>Thank you for shopping with us!</p>
            <hr>
            <div class="receipt-line"><span>Invoice</span><span>${escapeHTML(sale.invoice)}</span></div>
            <div class="receipt-line"><span>Date</span><span>${new Date(sale.date).toLocaleString()}</span></div>
            <div class="receipt-line"><span>Customer</span><span>${escapeHTML(sale.customer)}</span></div>
            <hr>
            ${(sale.items || []).map(item => `
                <div class="receipt-line">
                    <span>${escapeHTML(item.name)} × ${item.quantity}</span>
                    <span>${money(item.price * item.quantity)}</span>
                </div>
            `).join("")}
            <hr>
            <div class="receipt-line"><span>Subtotal</span><span>${money(sale.subtotal)}</span></div>
            <div class="receipt-line"><span>Discount</span><span>-${money(sale.discount)}</span></div>
            <div class="receipt-line"><strong>Total</strong><strong>${money(sale.total)}</strong></div>
            <div class="receipt-line"><span>Payment</span><span>${escapeHTML(sale.method)}</span></div>
            <div class="receipt-line"><span>Received</span><span>${money(sale.received)}</span></div>
            <div class="receipt-line"><span>Change</span><span>${money(sale.change)}</span></div>
            <hr>
            <p>Have a wonderful day!</p>
        </div>`;
    $("#receipt-modal").classList.remove("hidden");
}

$("#close-receipt").addEventListener("click", () => {
    $("#receipt-modal").classList.add("hidden");
});

$("#print-receipt").addEventListener("click", () => window.print());

// -------------------- DASHBOARD --------------------

function renderDashboard() {
    const today = new Date().toDateString();
    const todaysSales = sales.filter(s => new Date(s.date).toDateString() === today);
    const revenue = todaysSales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);

    $("#stat-sales").textContent = money(revenue);
    $("#stat-transactions").textContent = todaysSales.length;
    $("#stat-products").textContent = products.length;

    const lowStock = products.filter(p => p.stock <= 10);
    $("#stat-low-stock").textContent = lowStock.length;

    $("#low-stock-list").innerHTML = lowStock.slice(0, 4).map(product => `
        <div class="stock-alert">
            <div class="stock-product-icon"><i class="bx bx-package"></i></div>
            <div class="stock-info">
                <strong>${escapeHTML(product.name)}</strong>
                <small>Stock remaining</small>
            </div>
            <span class="stock-quantity">${product.stock} left</span>
        </div>
    `).join("") || "<p>All products are well stocked.</p>";

    $("#recent-sales").innerHTML = sales.slice(0, 5).map(sale => `
        <tr>
            <td>${escapeHTML(sale.invoice)}</td>
            <td>${new Date(sale.date).toLocaleString()}</td>
            <td>${(sale.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)}</td>
            <td>Admin User</td>
            <td>${money(sale.total)}</td>
            <td><span class="status-badge status-completed">Completed</span></td>
        </tr>
    `).join("") || `
        <tr><td colspan="6">No transactions yet. Start a sale to see it here.</td></tr>`;
}

// -------------------- BACKUP EXPORT --------------------

function exportBackup() {
    const backup = {
        exportedAt: new Date().toISOString(),
        products,
        sales,
        customers,
        stockMovements,
        invoiceCounter
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cam-mart-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Backup downloaded.");
}

// -------------------- INITIALIZE --------------------

updateCustomerSelect();
renderProducts();
renderCart();
renderDashboard();