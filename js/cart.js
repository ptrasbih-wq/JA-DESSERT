/**
 * ==========================================================================
 * JIHAN DESSERT — SHOPPING CART & ORDER MANAGEMENT
 * ==========================================================================
 * Handles persistent cart storage via localStorage, quantity operations,
 * slide-over drawer rendering, toast notifications, and WhatsApp message builder.
 * ==========================================================================
 */

const JIHAN_CART_KEY = "jihan_dessert_cart_v1";

class JihanCartManager {
  constructor() {
    this.cart = this.loadCart();
    this.init();
  }

  loadCart() {
    try {
      const stored = localStorage.getItem(JIHAN_CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.warn("Could not load cart from localStorage:", e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(JIHAN_CART_KEY, JSON.stringify(this.cart));
    } catch (e) {
      console.warn("Could not save cart to localStorage:", e);
    }
    this.updateUI();
  }

  init() {
    // Wait for DOM to be ready before binding UI elements
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.setupDOM());
    } else {
      this.setupDOM();
    }
  }

  setupDOM() {
    this.injectCartDrawer();
    this.injectToastContainer();
    this.updateUI();
    this.bindEvents();
  }

  // Add an item to cart
  addItem(productId, quantity = 1, options = {}) {
    const product = JIHAN_PRODUCTS.find(p => p.id === productId);
    if (!product) {
      console.error("Product not found with id:", productId);
      return;
    }
    if (product.inStock === false || product.availability === "Out of Stock") {
      this.showToast(`Sorry, ${product.name} is currently out of stock.`, "warning");
      return;
    }

    const existingIndex = this.cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        quantity: quantity,
        portion: product.details.portion,
        options: options
      });
    }

    this.saveCart();
    this.showToast(`✨ ${product.name} added to cart!`, "success");
    this.openDrawer();
  }

  // Update item quantity
  updateQuantity(productId, quantity) {
    const itemIndex = this.cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
      if (quantity <= 0) {
        this.cart.splice(itemIndex, 1);
        this.showToast("Item removed from cart", "info");
      } else {
        this.cart[itemIndex].quantity = quantity;
      }
      this.saveCart();
    }
  }

  // Remove item
  removeItem(productId) {
    const item = this.cart.find(i => i.id === productId);
    const name = item ? item.name : "Item";
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
    this.showToast(`${name} removed from your cart.`, "info");
  }

  // Clear cart completely
  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  // Get total item count
  getTotalCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  // Get subtotal in IDR
  getSubtotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Update all badges and drawer content
  updateUI() {
    const count = this.getTotalCount();
    const badges = document.querySelectorAll(".cart-badge-count");
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? "inline-flex" : "none";
    });

    this.renderDrawerItems();

    // If on cart.html page, trigger page re-render
    if (typeof renderCartPageTable === "function") {
      renderCartPageTable();
    }
  }

  // Inject Slide-Over Cart Drawer HTML into DOM if not present
  injectCartDrawer() {
    if (document.getElementById("cart-drawer-container")) return;

    const isFile = window.location.protocol === "file:";
    const cartHref = isFile ? "cart.html" : "/cart";
    const productsHref = isFile ? "products.html" : "/products";

    const drawerHTML = `
      <div id="cart-drawer-container">
        <div id="cart-drawer-backdrop" class="cart-drawer-backdrop" onclick="jihanCart.closeDrawer()"></div>
        <aside id="cart-drawer" class="cart-drawer" aria-label="Shopping Cart">
          <div class="cart-drawer-header">
            <div class="cart-drawer-title-wrap">
              <span class="cart-drawer-icon">🛍️</span>
              <h2 class="cart-drawer-title">Your Sweet Basket</h2>
              <span class="cart-drawer-count">(<span class="cart-badge-count">0</span> items)</span>
            </div>
            <button class="cart-drawer-close" onclick="jihanCart.closeDrawer()" aria-label="Close cart">✕</button>
          </div>

          <div id="cart-drawer-body" class="cart-drawer-body">
            <!-- Items rendered via JS -->
          </div>

          <div id="cart-drawer-footer" class="cart-drawer-footer">
            <div class="cart-summary-line">
              <span class="cart-summary-label">Estimated Subtotal</span>
              <span id="cart-drawer-subtotal" class="cart-summary-value">Rp 0</span>
            </div>
            <p class="cart-delivery-note">✨ Delivery fee calculated at checkout based on distance.</p>
            <div class="cart-drawer-actions">
              <a href="${cartHref}" class="btn btn-outline btn-block">Review Order Details</a>
              <button class="btn btn-primary btn-block btn-wa-checkout" onclick="jihanCart.proceedQuickWhatsApp()">
                <span>Order via WhatsApp</span>
                <span class="btn-wa-icon">💬</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", drawerHTML);
  }

  // Render items inside the drawer
  renderDrawerItems() {
    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    const subtotalEl = document.getElementById("cart-drawer-subtotal");
    if (!body || !footer) return;

    if (this.cart.length === 0) {
      const productsHref = window.location.protocol === "file:" ? "products.html" : "/products";
      body.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🍰</div>
          <h3>Your basket is empty</h3>
          <p>Treat yourself or someone special to our freshly baked desserts today!</p>
          <a href="${productsHref}" class="btn btn-secondary" onclick="jihanCart.closeDrawer()">Explore Our Menu</a>
        </div>
      `;
      footer.style.display = "none";
      return;
    }

    footer.style.display = "block";
    if (subtotalEl) {
      subtotalEl.textContent = formatRupiah(this.getSubtotal());
    }

    body.innerHTML = this.cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h4 class="cart-item-name">${item.name}</h4>
            <button class="cart-item-remove" onclick="jihanCart.removeItem('${item.id}')" title="Remove item" aria-label="Remove ${item.name}">✕</button>
          </div>
          <span class="cart-item-portion">${item.portion || ''}</span>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatRupiah(item.price)}</span>
            <div class="qty-control">
              <button class="qty-btn minus" onclick="jihanCart.updateQuantity('${item.id}', ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn plus" onclick="jihanCart.updateQuantity('${item.id}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Drawer Controls
  openDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-drawer-backdrop");
    if (drawer && backdrop) {
      drawer.classList.add("active");
      backdrop.classList.add("active");
      document.body.classList.add("cart-open");
    }
  }

  closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-drawer-backdrop");
    if (drawer && backdrop) {
      drawer.classList.remove("active");
      backdrop.classList.remove("active");
      document.body.classList.remove("cart-open");
    }
  }

  // Toast notification container
  injectToastContainer() {
    if (document.getElementById("toast-container")) return;
    const container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-item toast-${type}`;
    toast.innerHTML = `
      <div class="toast-message">${message}</div>
      <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("fade-out");
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }

  // Quick checkout via WhatsApp directly from the drawer
  proceedQuickWhatsApp() {
    if (this.cart.length === 0) {
      this.showToast("Your cart is empty. Add a dessert first!", "warning");
      return;
    }

    // Direct user to checkout page without .html on web servers (with file:// fallback)
    window.location.href = window.location.protocol === "file:" ? "cart.html" : "/cart";
  }

  // Format the complete order into a professional WhatsApp text message
  generateWhatsAppMessage(customerData = {}) {
    const {
      customerName = "[Customer Name]",
      customerPhone = "[Customer Phone]",
      deliveryMethod = "Instant Courier",
      deliveryDate = "As soon as possible",
      deliveryTime = "14:00 WIB",
      deliveryAddress = "[Delivery Address / Self Pickup]",
      packaging = "Standard Eco Box & Ribbon",
      notes = "None"
    } = customerData;

    let text = `🧁 *NEW ORDER — JIHAN DESSERT*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Customer Details*\n`;
    text += `• Name: ${customerName}\n`;
    text += `• WhatsApp / Phone: ${customerPhone}\n`;
    text += `• Delivery Option: ${deliveryMethod}\n`;
    text += `• Requested Date: ${deliveryDate}\n`;
    text += `• Requested Time: ${deliveryTime}\n`;
    text += `• Destination Address: ${deliveryAddress}\n`;
    text += `• Packaging: ${packaging}\n\n`;

    text += `📦 *ORDER ITEMS:*\n`;
    this.cart.forEach((item, index) => {
      const lineTotal = item.price * item.quantity;
      text += `${index + 1}. *${item.name}*\n`;
      text += `   Qty: ${item.quantity}x @ ${formatRupiah(item.price)} = ${formatRupiah(lineTotal)}\n`;
    });

    const subtotal = this.getSubtotal();
    text += `\n━━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Estimated Subtotal:* ${formatRupiah(subtotal)}\n`;
    text += `*Delivery Fee:* To be confirmed by admin\n`;
    text += `*Grand Total:* ~${formatRupiah(subtotal)} (Excl. delivery)\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━\n`;

    if (notes && notes.trim() !== "None" && notes.trim() !== "") {
      text += `*Special Note / Greeting Card:* "${notes}"\n\n`;
    }

    text += `Kindly confirm availability and payment details. Thank you! ✨`;
    return text;
  }

  // Send WhatsApp message
  sendWhatsAppOrder(customerData = {}) {
    const rawMessage = this.generateWhatsAppMessage(customerData);
    const encoded = encodeURIComponent(rawMessage);
    const targetNumber = JIHAN_CONFIG.contact.whatsappNumber;
    const waUrl = `https://wa.me/${targetNumber}?text=${encoded}`;

    // Open WhatsApp in new tab
    window.open(waUrl, "_blank");
  }

  bindEvents() {
    // Bind all cart toggle buttons across pages
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action='toggle-cart']");
      if (target) {
        e.preventDefault();
        const drawer = document.getElementById("cart-drawer");
        if (drawer && drawer.classList.contains("active")) {
          this.closeDrawer();
        } else {
          this.openDrawer();
        }
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeDrawer();
      }
    });
  }
}

// Global cart instance
const jihanCart = new JihanCartManager();
