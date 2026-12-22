/**
 * ==========================================================================
 * JIHAN DESSERT — MAIN APPLICATION SCRIPTS
 * ==========================================================================
 * Coordinates page navigation, mobile menu, quick view modals, product cards,
 * filters, search, gallery lightbox, and placeholder data binding.
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initPlaceholderBindings();
  initQuickViewModal();
  initBackToTop();
  
  // Page-specific initializers
  if (document.getElementById("featured-products-grid")) {
    renderFeaturedProducts();
  }
  if (document.getElementById("catalog-products-grid")) {
    initCatalogPage();
  }
  if (document.getElementById("gallery-grid")) {
    initGalleryPage();
  }
  if (document.getElementById("contact-order-form")) {
    initContactPage();
  }
});

/* ==========================================================================
   NAVBAR & MOBILE MENU
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const backdrop = document.querySelector(".nav-backdrop");

  // Sticky header shadow on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header?.classList.add("header-scrolled");
    } else {
      header?.classList.remove("header-scrolled");
    }
  });

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("nav-open");
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    backdrop?.addEventListener("click", closeMobileNav);
  }

  function openMobileNav() {
    navMenu?.classList.add("nav-open");
    navToggle?.classList.add("is-active");
    backdrop?.classList.add("is-active");
    navToggle?.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-locked");
  }

  function closeMobileNav() {
    navMenu?.classList.remove("nav-open");
    navToggle?.classList.remove("is-active");
    backdrop?.classList.remove("is-active");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-locked");
  }

  // Highlight active link based on clean URL or .html pathname
  const normalizeRoute = (path) => {
    const clean = String(path || "")
      .split("?")[0]
      .split("#")[0]
      .replace(/^\/+|\/+$/g, "")
      .replace(/\.html$/i, "");
    return clean === "" ? "index" : clean;
  };

  const currentRoute = normalizeRoute(window.location.pathname.split("/").pop());
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (normalizeRoute(href) === currentRoute) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Fallback for opening HTML files directly via file:// protocol in Explorer
  if (window.location.protocol === "file:") {
    const fileMap = {
      "/": "index.html",
      "/about": "about.html",
      "/products": "products.html",
      "/gallery": "gallery.html",
      "/contact": "contact.html",
      "/cart": "cart.html",
      "/admin": "admin.html"
    };
    document.querySelectorAll("a[href^='/']").forEach(anchor => {
      const target = fileMap[anchor.getAttribute("href")];
      if (target) anchor.setAttribute("href", target);
    });
  }
}

/* ==========================================================================
   DYNAMIC PLACEHOLDER INJECTION FROM CONFIG
   ========================================================================== */
function initPlaceholderBindings() {
  // Bind Announcement Bar
  const announceEl = document.getElementById("announcement-text");
  if (announceEl && JIHAN_CONFIG.announcement?.text) {
    announceEl.textContent = JIHAN_CONFIG.announcement.text;
  }

  // Bind Brand Names
  document.querySelectorAll("[data-bind='brand-name']").forEach(el => {
    el.textContent = JIHAN_CONFIG.brandName;
  });

  // Bind Taglines
  document.querySelectorAll("[data-bind='tagline']").forEach(el => {
    el.textContent = JIHAN_CONFIG.tagline;
  });
  document.querySelectorAll("[data-bind='sub-tagline']").forEach(el => {
    el.textContent = JIHAN_CONFIG.subTagline;
  });

  // Bind WhatsApp display and links
  document.querySelectorAll("[data-bind='wa-display']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.whatsappDisplay;
  });
  document.querySelectorAll("[data-bind='wa-link']").forEach(el => {
    const rawNumber = JIHAN_CONFIG.contact.whatsappNumber;
    el.setAttribute("href", `https://wa.me/${rawNumber}?text=${encodeURIComponent("Hello Jihan Dessert, I have an inquiry!")}`);
  });

  // Bind Instagram
  document.querySelectorAll("[data-bind='ig-handle']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.instagramHandle;
  });
  document.querySelectorAll("[data-bind='ig-link']").forEach(el => {
    el.setAttribute("href", JIHAN_CONFIG.contact.instagramUrl);
  });

  // Bind Address & Hours
  document.querySelectorAll("[data-bind='address']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.address;
  });
  document.querySelectorAll("[data-bind='hours-weekdays']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.hours.weekdays;
  });
  document.querySelectorAll("[data-bind='hours-weekends']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.hours.weekends;
  });
  document.querySelectorAll("[data-bind='email']").forEach(el => {
    el.textContent = JIHAN_CONFIG.contact.email;
    el.setAttribute("href", `mailto:${JIHAN_CONFIG.contact.email}`);
  });

  // Copyright year
  document.querySelectorAll("[data-bind='current-year']").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ==========================================================================
   HTML ESCAPING HELPER
   ========================================================================== */
function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   HOMEPAGE: FEATURED PRODUCTS
   ========================================================================== */
function renderFeaturedProducts() {
  const container = document.getElementById("featured-products-grid");
  if (!container) return;

  const featured = JIHAN_PRODUCTS.filter(p => p.isFeatured);
  const itemsToShow = featured.length > 0 ? featured.slice(0, 6) : JIHAN_PRODUCTS.slice(0, 6);

  container.innerHTML = itemsToShow.map(product => createProductCardHTML(product)).join("");
}

/* ==========================================================================
   REUSABLE PRODUCT CARD GENERATOR
   ========================================================================== */
function createProductCardHTML(product) {
  const isOut = product.inStock === false || product.availability === "Out of Stock";
  const badgeHTML = product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : "";
  const availabilityBadge = isOut
    ? `<span class="product-avail-badge badge-outofstock">● ${escapeHTML(product.availability)}</span>`
    : product.availability.includes("Pre-Order")
      ? `<span class="product-avail-badge badge-preorder">🕒 ${escapeHTML(product.availability)}</span>`
      : `<span class="product-avail-badge badge-instock">● ${escapeHTML(product.availability)}</span>`;

  const actionButton = isOut
    ? `<button class="btn btn-outline btn-sm btn-add-cart" disabled aria-disabled="true" style="opacity: 0.6; cursor: not-allowed;">Out of Stock</button>`
    : `<button class="btn btn-primary btn-sm btn-add-cart" onclick="jihanCart.addItem('${escapeHTML(product.id)}')" aria-label="Add ${escapeHTML(product.name)} to cart"><span>+ Add to Cart</span></button>`;

  return `
    <article class="product-card" data-id="${escapeHTML(product.id)}" data-category="${escapeHTML(product.categorySlug)}">
      <div class="product-image-container">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" class="product-image" loading="lazy" />
        ${badgeHTML}
        <button class="product-quick-view-btn" onclick="openProductQuickView('${escapeHTML(product.id)}')" aria-label="Quick View of ${escapeHTML(product.name)}">
          Quick View
        </button>
      </div>

      <div class="product-content">
        <div class="product-meta">
          <span class="product-category">${escapeHTML(product.category)}</span>
          ${availabilityBadge}
        </div>
        <h3 class="product-title">${escapeHTML(product.name)}</h3>
        <p class="product-description">${escapeHTML(product.shortDesc)}</p>
        
        <div class="product-footer">
          <div class="product-price-wrap">
            <span class="product-price-label">Price</span>
            <span class="product-price">${formatRupiah(product.price)}</span>
          </div>
          ${actionButton}
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   PRODUCT CATALOG PAGE: SEARCH, FILTER, SORT
   ========================================================================== */
let activeCategory = "all";
let activeSearchQuery = "";
let activeSortOption = "featured";

function initCatalogPage() {
  renderCategoryTabs();
  renderCatalogProducts();

  // Search input handler
  const searchInput = document.getElementById("catalog-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      activeSearchQuery = e.target.value.toLowerCase().trim();
      renderCatalogProducts();
    });
  }

  // Sort dropdown handler
  const sortSelect = document.getElementById("catalog-sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      activeSortOption = e.target.value;
      renderCatalogProducts();
    });
  }
}

function renderCategoryTabs() {
  const container = document.getElementById("catalog-category-tabs");
  if (!container) return;

  container.innerHTML = JIHAN_CATEGORIES.map(cat => `
    <button class="category-tab-btn ${cat.id === activeCategory ? 'active' : ''}" 
            onclick="selectCategoryFilter('${cat.id}')">
      <span>${cat.name}</span>
      <span class="category-tab-count">${cat.count}</span>
    </button>
  `).join("");
}

function selectCategoryFilter(categoryId) {
  activeCategory = categoryId;
  renderCategoryTabs();
  renderCatalogProducts();
}

function renderCatalogProducts() {
  const container = document.getElementById("catalog-products-grid");
  const countEl = document.getElementById("catalog-results-count");
  if (!container) return;

  let filtered = JIHAN_PRODUCTS.filter(product => {
    const matchesCategory = (activeCategory === "all") || (product.categorySlug === activeCategory);
    const matchesSearch = !activeSearchQuery || 
      product.name.toLowerCase().includes(activeSearchQuery) ||
      product.shortDesc.toLowerCase().includes(activeSearchQuery) ||
      product.category.toLowerCase().includes(activeSearchQuery);
    return matchesCategory && matchesSearch;
  });

  // Sorting
  if (activeSortOption === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSortOption === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSortOption === "name-az") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (activeSortOption === "name-za") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} dessert${filtered.length === 1 ? '' : 's'}`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="catalog-empty-state">
        <div class="empty-icon">🍰</div>
        <h3>No desserts found</h3>
        <p>We couldn't find any sweets matching "${activeSearchQuery}". Try another keyword or browse all categories!</p>
        <button class="btn btn-secondary" onclick="resetCatalogFilters()">View All Desserts</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => createProductCardHTML(product)).join("");
}

function resetCatalogFilters() {
  activeCategory = "all";
  activeSearchQuery = "";
  const searchInput = document.getElementById("catalog-search-input");
  if (searchInput) searchInput.value = "";
  renderCategoryTabs();
  renderCatalogProducts();
}

/* ==========================================================================
   PRODUCT QUICK VIEW MODAL
   ========================================================================== */
function initQuickViewModal() {
  if (document.getElementById("quickview-modal-container")) return;

  const modalHTML = `
    <div id="quickview-modal-container" class="modal-backdrop" onclick="closeProductQuickView(event)">
      <div class="modal-dialog" onclick="event.stopPropagation()">
        <button class="modal-close-btn" onclick="closeProductQuickView()" aria-label="Close modal">✕</button>
        <div id="quickview-modal-content" class="quickview-content">
          <!-- Dynamically populated -->
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
}

let currentQuickViewProduct = null;
let currentQuickViewQty = 1;

function openProductQuickView(productId) {
  const product = JIHAN_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentQuickViewProduct = product;
  currentQuickViewQty = 1;

  const container = document.getElementById("quickview-modal-content");
  const modal = document.getElementById("quickview-modal-container");
  if (!container || !modal) return;

  const isOut = product.inStock === false || product.availability === "Out of Stock";

  container.innerHTML = `
    <div class="quickview-grid">
      <div class="quickview-image-wrap">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" class="quickview-img" />
        ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ''}
      </div>

      <div class="quickview-details">
        <span class="quickview-category">${escapeHTML(product.category)}</span>
        <h2 class="quickview-title">${escapeHTML(product.name)}</h2>
        <div class="quickview-price">${formatRupiah(product.price)}</div>
        <p class="quickview-desc">${escapeHTML(product.fullDesc)}</p>

        <div class="quickview-specs">
          <div class="spec-row">
            <span class="spec-label">Serving:</span>
            <span class="spec-val">${escapeHTML(product.details.portion)}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Ingredients:</span>
            <span class="spec-val">${escapeHTML(product.details.ingredients)}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Allergens:</span>
            <span class="spec-val allergen-highlight">${escapeHTML(product.details.allergens)}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Storage:</span>
            <span class="spec-val">${escapeHTML(product.details.storage)}</span>
          </div>
        </div>

        <div class="quickview-order-bar">
          ${isOut ? `
            <button class="btn btn-outline btn-add-modal" disabled aria-disabled="true" style="opacity: 0.6; cursor: not-allowed;">
              <span>Currently Out of Stock</span>
            </button>
          ` : `
            <div class="qty-picker">
              <button class="qty-picker-btn" onclick="updateQuickViewQty(-1)" aria-label="Decrease quantity">−</button>
              <span id="quickview-qty-display" class="qty-picker-val">1</span>
              <button class="qty-picker-btn" onclick="updateQuickViewQty(1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn-primary btn-add-modal" onclick="addCurrentQuickViewToCart()">
              <span>Add to Cart</span>
            </button>
          `}
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function updateQuickViewQty(delta) {
  currentQuickViewQty = Math.max(1, currentQuickViewQty + delta);
  const display = document.getElementById("quickview-qty-display");
  if (display) display.textContent = currentQuickViewQty;
}

function addCurrentQuickViewToCart() {
  if (currentQuickViewProduct) {
    jihanCart.addItem(currentQuickViewProduct.id, currentQuickViewQty);
    closeProductQuickView();
  }
}

function closeProductQuickView(e) {
  const modal = document.getElementById("quickview-modal-container");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}

/* ==========================================================================
   GALLERY PAGE: LIGHTBOX & FILTERING
   ========================================================================== */
const JIHAN_GALLERY = [
  {
    title: "Regal Cheesecake",
    caption: "Layered Marie Regal crumbs with smooth cream cheese — Rp 13.000",
    category: "cheesecake-cups",
    img: "assets/images/regal-cheesecake.jpg"
  },
  {
    title: "Red Velvet Cheesecake",
    caption: "Rich red velvet crumbs & silky cream cheese layers — Rp 13.000",
    category: "cheesecake-cups",
    img: "assets/images/red-velvet-cheesecake.jpg"
  },
  {
    title: "Melty Cheese Brownies",
    caption: "Fudgy chocolate brownies with melted chocolate & grated cheese — Rp 13.000",
    category: "brownies-cups",
    img: "assets/images/melty-cheese-brownies.jpg"
  },
  {
    title: "Cheese Oreo Brownies",
    caption: "Chocolate brownies with half Oreo & half grated cheese topping — Rp 13.000",
    category: "brownies-cups",
    img: "assets/images/cheese-oreo-brownies.jpg"
  },
  {
    title: "Oreo Cheesecake",
    caption: "Creamy Oreo layers crowned with a classic Oreo cookie — Rp 13.000",
    category: "cheesecake-cups",
    img: "assets/images/oreo-cheesecake.jpg"
  },
  {
    title: "Cheesecuit",
    caption: "Signature square dessert box with cocoa or cheese & Oreo — Rp 13.000",
    category: "dessert-boxes",
    img: "assets/images/cheesecuit.jpg"
  }
];

let activeGalleryFilter = "all";

function initGalleryPage() {
  renderGalleryGrid();
  initGalleryLightbox();

  // Category buttons
  const buttons = document.querySelectorAll(".gallery-filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeGalleryFilter = btn.getAttribute("data-filter");
      renderGalleryGrid();
    });
  });
}

function renderGalleryGrid() {
  const container = document.getElementById("gallery-grid");
  if (!container) return;

  const items = activeGalleryFilter === "all" 
    ? JIHAN_GALLERY 
    : JIHAN_GALLERY.filter(item => item.category === activeGalleryFilter);

  container.innerHTML = items.map((item) => {
    const originalIndex = JIHAN_GALLERY.indexOf(item);
    return `
      <div class="gallery-card" onclick="openLightbox(${originalIndex})" data-index="${originalIndex}">
        <div class="gallery-img-wrapper">
          <img src="${item.img}" alt="${item.title}" class="gallery-img" loading="lazy" />
          <div class="gallery-overlay">
            <span class="gallery-zoom-icon">🔍</span>
            <h4 class="gallery-card-title">${item.title}</h4>
            <p class="gallery-card-caption">${item.caption}</p>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function initGalleryLightbox() {
  if (document.getElementById("lightbox-container")) return;

  const lightboxHTML = `
    <div id="lightbox-container" class="lightbox-backdrop" onclick="closeLightbox(event)">
      <div class="lightbox-modal" onclick="event.stopPropagation()">
        <button class="lightbox-close-btn" onclick="closeLightbox()" aria-label="Close lightbox">✕</button>
        <img id="lightbox-img" src="" alt="Gallery Image" class="lightbox-img" />
        <div class="lightbox-info">
          <h3 id="lightbox-title" class="lightbox-title"></h3>
          <p id="lightbox-caption" class="lightbox-caption"></p>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", lightboxHTML);
}

function openLightbox(index) {
  const item = JIHAN_GALLERY[index];
  if (!item) return;

  const modal = document.getElementById("lightbox-container");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const caption = document.getElementById("lightbox-caption");

  if (modal && img && title && caption) {
    img.src = item.img;
    title.textContent = item.title;
    caption.textContent = item.caption;
    modal.classList.add("active");
    document.body.classList.add("modal-open");
  }
}

function closeLightbox(e) {
  const modal = document.getElementById("lightbox-container");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}

/* ==========================================================================
   CONTACT PAGE: INQUIRY FORM & WHATSAPP QUICK CHAT
   ========================================================================== */
function initContactPage() {
  const form = document.getElementById("contact-order-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name")?.value || "Guest";
    const phone = document.getElementById("contact-phone")?.value || "-";
    const subject = document.getElementById("contact-subject")?.value || "General Inquiry";
    const message = document.getElementById("contact-message")?.value || "";

    const text = `🧁 *MESSAGE FROM JIHAN DESSERT CONTACT FORM*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `*Name:* ${name}\n` +
      `*Phone/WhatsApp:* ${phone}\n` +
      `*Subject:* ${subject}\n\n` +
      `*Message:*\n"${message}"\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `Sent via Jihan Dessert Website.`;

    const encoded = encodeURIComponent(text);
    const waUrl = `https://wa.me/${JIHAN_CONFIG.contact.whatsappNumber}?text=${encoded}`;

    // Show feedback toast and prompt open
    jihanCart.showToast("Opening WhatsApp with your formatted message...", "success");
    setTimeout(() => {
      window.open(waUrl, "_blank");
      form.reset();
    }, 700);
  });
}

/* ==========================================================================
   BACK TO TOP SCROLLER
   ========================================================================== */
function initBackToTop() {
  const backBtn = document.getElementById("back-to-top");
  if (!backBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backBtn.classList.add("visible");
    } else {
      backBtn.classList.remove("visible");
    }
  });

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
