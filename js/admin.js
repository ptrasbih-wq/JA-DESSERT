/**
 * ==========================================================================
 * JIHAN DESSERT — ADMIN PANEL (LOCALSTORAGE PRODUCT MANAGEMENT)
 * ==========================================================================
 * Provides default admin authentication (sessionStorage) and full CRUD
 * (Create, Read, Update, Delete, Reset Default) for Jihan Dessert products.
 * Changes are persisted in LocalStorage and sync live with index.html,
 * products.html, and cart.js in the same browser.
 *
 * NOTE: Client-side login below is intended for this University Course
 * Project demo without a backend server.
 * ==========================================================================
 */

const JIHAN_ADMIN_SESSION_KEY = "jihan_admin_session_v1";
const JIHAN_ADMIN_CREDENTIALS = {
  username: "admin",
  password: "jihan123"
};

let adminSearchQuery = "";
let adminCategoryFilter = "all";
let pendingDeleteId = null;

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("admin-app")) return;
  initAdminAuth();
  bindAdminDashboardEvents();
  renderAdminView();
});

/* ==========================================================================
   AUTHENTICATION
   ========================================================================== */
function isAdminAuthenticated() {
  try {
    return sessionStorage.getItem(JIHAN_ADMIN_SESSION_KEY) === "authenticated";
  } catch (e) {
    return false;
  }
}

function initAdminAuth() {
  const loginForm = document.getElementById("admin-login-form");
  const toggleBtn = document.getElementById("toggle-admin-password");
  const passwordInput = document.getElementById("admin-password");
  const errorBox = document.getElementById("admin-login-error");

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";
      toggleBtn.textContent = isHidden ? "Hide" : "Show";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("admin-username")?.value.trim() || "";
      const password = passwordInput?.value || "";

      if (
        username === JIHAN_ADMIN_CREDENTIALS.username &&
        password === JIHAN_ADMIN_CREDENTIALS.password
      ) {
        try {
          sessionStorage.setItem(JIHAN_ADMIN_SESSION_KEY, "authenticated");
        } catch (err) {
          console.warn("Could not persist admin session:", err);
        }
        if (errorBox) errorBox.style.display = "none";
        loginForm.reset();
        jihanCart.showToast("Welcome back, Admin!", "success");
        renderAdminView();
      } else {
        if (errorBox) {
          errorBox.textContent = "Invalid username or password. Please check the default credentials above.";
          errorBox.style.display = "block";
        }
      }
    });
  }
}

function adminLogout() {
  try {
    sessionStorage.removeItem(JIHAN_ADMIN_SESSION_KEY);
  } catch (e) {
    console.warn("Could not clear admin session:", e);
  }
  jihanCart.showToast("Logged out from Admin Panel.", "info");
  renderAdminView();
}

function renderAdminView() {
  const loginSection = document.getElementById("admin-login-section");
  const dashboardSection = document.getElementById("admin-dashboard-section");
  if (!loginSection || !dashboardSection) return;

  if (isAdminAuthenticated()) {
    loginSection.style.display = "none";
    dashboardSection.style.display = "block";
    renderAdminDashboard();
  } else {
    loginSection.style.display = "block";
    dashboardSection.style.display = "none";
  }
}

/* ==========================================================================
   DASHBOARD RENDERING & FILTERS
   ========================================================================== */
function bindAdminDashboardEvents() {
  const searchInput = document.getElementById("admin-search-input");
  const catSelect = document.getElementById("admin-category-filter");
  const productForm = document.getElementById("admin-product-form");
  const categorySelect = document.getElementById("prod-category-select");
  const imageUrlInput = document.getElementById("prod-image-url");
  const imageFileInput = document.getElementById("prod-image-file");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      adminSearchQuery = e.target.value.toLowerCase().trim();
      renderAdminTable();
    });
  }

  if (catSelect) {
    catSelect.addEventListener("change", (e) => {
      adminCategoryFilter = e.target.value;
      renderAdminTable();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      toggleCustomCategoryInput();
    });
  }

  if (imageUrlInput) {
    imageUrlInput.addEventListener("input", () => {
      updateImagePreview(imageUrlInput.value.trim());
    });
  }

  if (imageFileInput) {
    imageFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      compressImageToDataURL(file, (dataUrl) => {
        if (imageUrlInput) imageUrlInput.value = dataUrl;
        updateImagePreview(dataUrl);
        jihanCart.showToast("Photo uploaded and ready to save.", "success");
      });
    });
  }

  if (productForm) {
    productForm.addEventListener("submit", (e) => {
      e.preventDefault();
      saveProductFromModal();
    });
  }

  // Close admin modals on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAdminProductModal();
      closeAdminConfirmModal();
    }
  });
}

function renderAdminDashboard() {
  renderAdminStats();
  renderAdminCategoryFilter();
  renderAdminTable();
}

function renderAdminStats() {
  const totalEl = document.getElementById("stat-total-products");
  const inStockEl = document.getElementById("stat-instock-products");
  const categoriesEl = document.getElementById("stat-total-categories");
  const featuredEl = document.getElementById("stat-featured-products");

  const total = JIHAN_PRODUCTS.length;
  const inStock = JIHAN_PRODUCTS.filter(p => p.inStock !== false && p.availability !== "Out of Stock").length;
  const categories = Math.max(0, JIHAN_CATEGORIES.length - 1);
  const featured = JIHAN_PRODUCTS.filter(p => p.isFeatured).length;

  if (totalEl) totalEl.textContent = total;
  if (inStockEl) inStockEl.textContent = inStock;
  if (categoriesEl) categoriesEl.textContent = categories;
  if (featuredEl) featuredEl.textContent = featured;
}

function renderAdminCategoryFilter() {
  const select = document.getElementById("admin-category-filter");
  if (!select) return;

  const previous = adminCategoryFilter;
  select.innerHTML = JIHAN_CATEGORIES.map(cat => `
    <option value="${escapeHTML(cat.id)}">${escapeHTML(cat.name)} (${cat.count})</option>
  `).join("");

  const hasPrevious = JIHAN_CATEGORIES.some(c => c.id === previous);
  adminCategoryFilter = hasPrevious ? previous : "all";
  select.value = adminCategoryFilter;
}

function renderAdminTable() {
  const tbody = document.getElementById("admin-products-tbody");
  const emptyBox = document.getElementById("admin-table-empty");
  if (!tbody || !emptyBox) return;

  const filtered = JIHAN_PRODUCTS.filter(p => {
    const matchesCat = adminCategoryFilter === "all" || p.categorySlug === adminCategoryFilter;
    const matchesSearch =
      !adminSearchQuery ||
      p.name.toLowerCase().includes(adminSearchQuery) ||
      p.category.toLowerCase().includes(adminSearchQuery) ||
      p.shortDesc.toLowerCase().includes(adminSearchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    emptyBox.style.display = "block";
    return;
  }

  emptyBox.style.display = "none";
  tbody.innerHTML = filtered.map(p => {
    const isOut = p.inStock === false || p.availability === "Out of Stock";
    const availClass = isOut
      ? "badge-outofstock"
      : p.availability.includes("Pre-Order")
        ? "badge-preorder"
        : "badge-instock";

    return `
      <tr>
        <td>
          <div class="admin-product-cell">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" class="admin-product-thumb" />
            <div>
              <div class="admin-product-name">${escapeHTML(p.name)}</div>
              <div class="admin-product-sub">${escapeHTML(p.details?.portion || "1 serving")}${p.badge ? ` • ${escapeHTML(p.badge)}` : ""}</div>
            </div>
          </div>
        </td>
        <td>
          <span class="admin-category-pill">${escapeHTML(p.category)}</span>
        </td>
        <td>
          <strong>${formatRupiah(p.price)}</strong>
        </td>
        <td>
          <span class="product-avail-badge ${availClass}">● ${escapeHTML(p.availability)}</span>
        </td>
        <td>
          <button type="button" class="admin-featured-btn ${p.isFeatured ? "is-featured" : ""}" onclick="toggleProductFeatured('${escapeHTML(p.id)}')">
            ${p.isFeatured ? "★ Featured" : "☆ Standard"}
          </button>
        </td>
        <td>
          <div class="admin-row-actions">
            <button type="button" class="admin-btn-edit" onclick="openAdminProductModal('${escapeHTML(p.id)}')">Edit</button>
            <button type="button" class="admin-btn-delete" onclick="openDeleteProductConfirm('${escapeHTML(p.id)}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

/* ==========================================================================
   CREATE / EDIT PRODUCT MODAL
   ========================================================================== */
function populateFormCategoryOptions(selectedCategoryName = "") {
  const select = document.getElementById("prod-category-select");
  if (!select) return;

  const existingCategories = Array.from(new Set([
    ...JIHAN_PRODUCTS.map(p => p.category),
    "Cheesecake Cups",
    "Brownies Cups",
    "Dessert Boxes"
  ].filter(Boolean)));

  select.innerHTML = existingCategories.map(cat => `
    <option value="${escapeHTML(cat)}">${escapeHTML(cat)}</option>
  `).join("") + `<option value="__custom__">+ Add New Category...</option>`;

  if (selectedCategoryName && existingCategories.includes(selectedCategoryName)) {
    select.value = selectedCategoryName;
  } else if (selectedCategoryName) {
    select.value = "__custom__";
    const customInput = document.getElementById("prod-category-custom");
    if (customInput) customInput.value = selectedCategoryName;
  } else {
    select.value = existingCategories[0] || "__custom__";
  }

  toggleCustomCategoryInput();
}

function toggleCustomCategoryInput() {
  const select = document.getElementById("prod-category-select");
  const customWrap = document.getElementById("prod-category-custom-wrap");
  const customInput = document.getElementById("prod-category-custom");
  if (!select || !customWrap) return;

  const isCustom = select.value === "__custom__";
  customWrap.style.display = isCustom ? "block" : "none";
  if (customInput) customInput.required = isCustom;
}

function openAdminProductModal(productId = null) {
  const modal = document.getElementById("admin-product-modal");
  const titleEl = document.getElementById("admin-modal-title");
  const form = document.getElementById("admin-product-form");
  const fileInput = document.getElementById("prod-image-file");
  if (!modal || !form) return;

  form.reset();
  if (fileInput) fileInput.value = "";

  const product = productId ? JIHAN_PRODUCTS.find(p => p.id === productId) : null;

  if (product) {
    if (titleEl) titleEl.textContent = `Edit Product: ${product.name}`;
    document.getElementById("prod-id").value = product.id;
    document.getElementById("prod-name").value = product.name;
    populateFormCategoryOptions(product.category);
    document.getElementById("prod-price").value = product.price;
    document.getElementById("prod-availability").value = product.availability;
    document.getElementById("prod-badge").value = product.badge || "";
    document.getElementById("prod-featured").checked = Boolean(product.isFeatured);
    document.getElementById("prod-image-url").value = product.image;
    updateImagePreview(product.image);
    document.getElementById("prod-short-desc").value = product.shortDesc;
    document.getElementById("prod-full-desc").value = product.fullDesc;
    document.getElementById("prod-portion").value = product.details?.portion || "";
    document.getElementById("prod-ingredients").value = product.details?.ingredients || "";
    document.getElementById("prod-allergens").value = product.details?.allergens || "";
    document.getElementById("prod-storage").value = product.details?.storage || "";
  } else {
    if (titleEl) titleEl.textContent = "Add New Product";
    document.getElementById("prod-id").value = "";
    populateFormCategoryOptions("Cheesecake Cups");
    document.getElementById("prod-price").value = 13000;
    document.getElementById("prod-availability").value = "In Stock";
    document.getElementById("prod-badge").value = "";
    document.getElementById("prod-featured").checked = true;
    document.getElementById("prod-image-url").value = "assets/images/cheesecuit.jpg";
    updateImagePreview("assets/images/cheesecuit.jpg");
    document.getElementById("prod-portion").value = "Dessert Cup (1 serving)";
    document.getElementById("prod-storage").value = "Keep refrigerated (2°C – 4°C). Best enjoyed chilled within 3 days.";
  }

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeAdminProductModal() {
  const modal = document.getElementById("admin-product-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}

function updateImagePreview(src) {
  const preview = document.getElementById("prod-image-preview");
  if (!preview) return;
  preview.src = src || "assets/images/cheesecuit.jpg";
}

function compressImageToDataURL(file, callback) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 720;
      let width = img.width;
      let height = img.height;

      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function saveProductFromModal() {
  const id = document.getElementById("prod-id").value.trim();
  const name = document.getElementById("prod-name").value.trim();
  const catSelectVal = document.getElementById("prod-category-select").value;
  const customCat = document.getElementById("prod-category-custom").value.trim();
  const category = catSelectVal === "__custom__" ? customCat : catSelectVal;
  const price = Number(document.getElementById("prod-price").value);
  const availability = document.getElementById("prod-availability").value;
  const badge = document.getElementById("prod-badge").value.trim();
  const isFeatured = document.getElementById("prod-featured").checked;
  const image = document.getElementById("prod-image-url").value.trim() || "assets/images/cheesecuit.jpg";
  const shortDesc = document.getElementById("prod-short-desc").value.trim();
  const fullDesc = document.getElementById("prod-full-desc").value.trim() || shortDesc;
  const portion = document.getElementById("prod-portion").value.trim() || "1 serving";
  const ingredients = document.getElementById("prod-ingredients").value.trim() || "-";
  const allergens = document.getElementById("prod-allergens").value.trim() || "-";
  const storage = document.getElementById("prod-storage").value.trim() || "Keep refrigerated (2°C – 4°C).";

  if (!name || !category || Number.isNaN(price) || price < 0 || !shortDesc) {
    jihanCart.showToast("Please complete all required fields (*).", "warning");
    return;
  }

  const record = normalizeProductRecord({
    id: id || `jd-${Date.now()}`,
    name,
    category,
    categorySlug: slugifyCategory(category),
    price,
    shortDesc,
    fullDesc,
    image,
    badge,
    availability,
    inStock: availability !== "Out of Stock",
    isFeatured,
    details: { portion, ingredients, allergens, storage }
  });

  const nextProducts = [...JIHAN_PRODUCTS];
  if (id) {
    const idx = nextProducts.findIndex(p => p.id === id);
    if (idx > -1) {
      nextProducts[idx] = record;
    } else {
      nextProducts.push(record);
    }
  } else {
    nextProducts.push(record);
  }

  const saved = saveJihanProducts(nextProducts);
  if (!saved) {
    jihanCart.showToast("Failed to save (image may be too large for browser storage).", "warning");
    return;
  }

  closeAdminProductModal();
  renderAdminDashboard();
  jihanCart.showToast(id ? `Updated "${record.name}".` : `Added "${record.name}" to catalog.`, "success");
}

function toggleProductFeatured(productId) {
  const nextProducts = JIHAN_PRODUCTS.map(p =>
    p.id === productId ? { ...p, isFeatured: !p.isFeatured } : p
  );
  saveJihanProducts(nextProducts);
  renderAdminDashboard();
  jihanCart.showToast("Featured status updated.", "info");
}

/* ==========================================================================
   DELETE & RESET CONFIRMATION MODALS
   ========================================================================== */
function openDeleteProductConfirm(productId) {
  const product = JIHAN_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  pendingDeleteId = productId;
  const modal = document.getElementById("admin-confirm-modal");
  const titleEl = document.getElementById("admin-confirm-title");
  const descEl = document.getElementById("admin-confirm-desc");
  const actionBtn = document.getElementById("admin-confirm-btn");

  if (titleEl) titleEl.textContent = "Delete Product?";
  if (descEl) descEl.textContent = `Are you sure you want to delete "${product.name}" from the Jihan Dessert catalog?`;
  if (actionBtn) {
    actionBtn.textContent = "Yes, Delete Product";
    actionBtn.onclick = () => confirmDeleteProduct();
  }

  if (modal) {
    modal.classList.add("active");
    document.body.classList.add("modal-open");
  }
}

function confirmDeleteProduct() {
  if (!pendingDeleteId) return;
  const target = JIHAN_PRODUCTS.find(p => p.id === pendingDeleteId);
  const nextProducts = JIHAN_PRODUCTS.filter(p => p.id !== pendingDeleteId);
  saveJihanProducts(nextProducts);
  pendingDeleteId = null;
  closeAdminConfirmModal();
  renderAdminDashboard();
  jihanCart.showToast(`Deleted "${target?.name || "product"}".`, "info");
}

function openResetDefaultConfirm() {
  const modal = document.getElementById("admin-confirm-modal");
  const titleEl = document.getElementById("admin-confirm-title");
  const descEl = document.getElementById("admin-confirm-desc");
  const actionBtn = document.getElementById("admin-confirm-btn");

  if (titleEl) titleEl.textContent = "Reset to Default Menu?";
  if (descEl) descEl.textContent = "This will restore the original 6 Jihan Dessert items (Rp 13.000) and discard custom edits stored in this browser.";
  if (actionBtn) {
    actionBtn.textContent = "Yes, Reset Menu";
    actionBtn.onclick = () => {
      resetJihanProducts();
      closeAdminConfirmModal();
      renderAdminDashboard();
      jihanCart.showToast("Menu restored to default Jihan Dessert catalog.", "success");
    };
  }

  if (modal) {
    modal.classList.add("active");
    document.body.classList.add("modal-open");
  }
}

function closeAdminConfirmModal() {
  const modal = document.getElementById("admin-confirm-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}
