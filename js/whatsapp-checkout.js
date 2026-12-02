/**
 * ==========================================================================
 * JIHAN DESSERT — CART & WHATSAPP CHECKOUT PAGE LOGIC
 * ==========================================================================
 * Manages the dedicated cart.html view, custom checkout form fields,
 * real-time packaging addon calculations, and formatted WhatsApp message preview.
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-page-content")) {
    initCartPage();
  }
});

let packagingAddonPrice = 0;

function initCartPage() {
  renderCartPageTable();
  bindCheckoutFormEvents();
  setDefaultDeliveryDate();
}

function setDefaultDeliveryDate() {
  const dateInput = document.getElementById("order-date");
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
}

function renderCartPageTable() {
  const tableContainer = document.getElementById("cart-items-table-body");
  const emptyContainer = document.getElementById("cart-empty-view");
  const fullContainer = document.getElementById("cart-full-view");
  const subtotalEl = document.getElementById("summary-subtotal");
  const packagingEl = document.getElementById("summary-packaging");
  const grandTotalEl = document.getElementById("summary-grand-total");

  if (!tableContainer || !emptyContainer || !fullContainer) return;

  if (jihanCart.cart.length === 0) {
    emptyContainer.style.display = "block";
    fullContainer.style.display = "none";
    return;
  }

  emptyContainer.style.display = "none";
  fullContainer.style.display = "grid";

  // Render Table Rows
  tableContainer.innerHTML = jihanCart.cart.map(item => {
    const itemTotal = item.price * item.quantity;
    return `
      <tr class="cart-table-row">
        <td class="cart-product-cell">
          <div class="cart-product-thumb-wrap">
            <img src="${item.image}" alt="${item.name}" class="cart-product-thumb" />
            <div>
              <h4 class="cart-product-title">${item.name}</h4>
              <span class="cart-product-portion">${item.portion || ''}</span>
            </div>
          </div>
        </td>
        <td class="cart-price-cell">
          ${formatRupiah(item.price)}
        </td>
        <td class="cart-qty-cell">
          <div class="qty-control">
            <button class="qty-btn" onclick="jihanCart.updateQuantity('${item.id}', ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="jihanCart.updateQuantity('${item.id}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
          </div>
        </td>
        <td class="cart-total-cell">
          ${formatRupiah(itemTotal)}
        </td>
        <td class="cart-action-cell">
          <button class="cart-row-remove" onclick="jihanCart.removeItem('${item.id}')" title="Remove item" aria-label="Remove ${item.name}">
            ✕
          </button>
        </td>
      </tr>
    `;
  }).join("");

  // Update Summary Totals
  const subtotal = jihanCart.getSubtotal();
  const grandTotal = subtotal + packagingAddonPrice;

  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
  if (packagingEl) packagingEl.textContent = formatRupiah(packagingAddonPrice);
  if (grandTotalEl) grandTotalEl.textContent = formatRupiah(grandTotal);
}

function bindCheckoutFormEvents() {
  // Packaging options radio change
  const packagingRadios = document.querySelectorAll("input[name='packaging']");
  packagingRadios.forEach(radio => {
    radio.addEventListener("change", (e) => {
      if (e.target.value === "gift") {
        packagingAddonPrice = 15000;
      } else {
        packagingAddonPrice = 0;
      }
      renderCartPageTable();
    });
  });

  // Delivery Method change (adjust address requirement if Self Pickup)
  const deliverySelect = document.getElementById("order-delivery-method");
  const addressGroup = document.getElementById("address-form-group");
  const addressInput = document.getElementById("order-address");

  if (deliverySelect && addressGroup && addressInput) {
    deliverySelect.addEventListener("change", (e) => {
      if (e.target.value.includes("Pickup")) {
        addressInput.placeholder = "Kitchen pick-up: Mention pickup car/courier plate or person name (Optional)";
        addressInput.required = false;
      } else {
        addressInput.placeholder = "Enter full delivery address, benchmark, or unit number...";
        addressInput.required = true;
      }
    });
  }

  // Checkout Form Submission
  const checkoutForm = document.getElementById("checkout-order-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleCheckoutSubmit();
    });
  }
}

function handleCheckoutSubmit() {
  if (jihanCart.cart.length === 0) {
    jihanCart.showToast("Your cart is empty!", "warning");
    return;
  }

  const name = document.getElementById("order-name")?.value.trim() || "";
  const phone = document.getElementById("order-phone")?.value.trim() || "";
  const deliveryMethod = document.getElementById("order-delivery-method")?.value || "Instant Courier";
  const date = document.getElementById("order-date")?.value || "As soon as possible";
  const time = document.getElementById("order-time")?.value || "14:00 WIB";
  const address = document.getElementById("order-address")?.value.trim() || (deliveryMethod.includes("Pickup") ? "Self Pick-Up at Kitchen" : "");
  
  const selectedPackagingRadio = document.querySelector("input[name='packaging']:checked");
  const packagingText = selectedPackagingRadio?.parentElement?.textContent?.trim() || "Standard Eco Box & Ribbon";

  const notes = document.getElementById("order-notes")?.value.trim() || "None";

  if (!name || !phone) {
    jihanCart.showToast("Please fill in your name and WhatsApp number.", "warning");
    return;
  }

  const customerData = {
    customerName: name,
    customerPhone: phone,
    deliveryMethod: deliveryMethod,
    deliveryDate: date,
    deliveryTime: time,
    deliveryAddress: address,
    packaging: packagingText,
    notes: notes
  };

  showOrderConfirmationModal(customerData);
}

function showOrderConfirmationModal(customerData) {
  const generatedText = jihanCart.generateWhatsAppMessage(customerData);
  const rawNumber = JIHAN_CONFIG.contact.whatsappNumber;
  const encoded = encodeURIComponent(generatedText);
  const waUrl = `https://wa.me/${rawNumber}?text=${encoded}`;

  let modal = document.getElementById("order-confirm-modal");
  if (!modal) {
    const modalHTML = `
      <div id="order-confirm-modal" class="modal-backdrop" onclick="closeOrderConfirmModal(event)">
        <div class="modal-dialog order-confirm-dialog" onclick="event.stopPropagation()">
          <button class="modal-close-btn" onclick="closeOrderConfirmModal()">✕</button>
          
          <div class="confirm-header">
            <span class="confirm-icon">🍰</span>
            <h3 class="confirm-title">Ready to Send Your Order!</h3>
            <p class="confirm-subtitle">We have formatted your order details. Click below to connect directly with our admin on WhatsApp.</p>
          </div>

          <div class="confirm-preview-box">
            <div class="confirm-preview-header">
              <span>WhatsApp Message Preview</span>
              <button class="btn-copy-preview" onclick="copyWhatsAppMessage()" id="btn-copy-msg">📋 Copy Text</button>
            </div>
            <pre id="confirm-message-text" class="confirm-message-text"></pre>
          </div>

          <div class="confirm-actions">
            <button class="btn btn-outline" onclick="closeOrderConfirmModal()">Edit Details</button>
            <a id="btn-open-wa" href="#" target="_blank" class="btn btn-primary btn-send-wa">
              <span>Send via WhatsApp</span>
              <span class="btn-wa-icon">💬</span>
            </a>
          </div>

          <div class="confirm-disclaimer">
            <small>💡 Tip: WhatsApp will open with this message pre-filled. You can still make final adjustments before sending.</small>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    modal = document.getElementById("order-confirm-modal");
  }

  const textEl = document.getElementById("confirm-message-text");
  const waLink = document.getElementById("btn-open-wa");

  if (textEl) textEl.textContent = generatedText;
  if (waLink) {
    waLink.setAttribute("href", waUrl);
    waLink.onclick = () => {
      // Optional: keep items or ask to clear
      setTimeout(() => {
        closeOrderConfirmModal();
      }, 500);
    };
  }

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function copyWhatsAppMessage() {
  const textEl = document.getElementById("confirm-message-text");
  const copyBtn = document.getElementById("btn-copy-msg");
  if (!textEl) return;

  navigator.clipboard.writeText(textEl.textContent).then(() => {
    if (copyBtn) copyBtn.textContent = "✅ Copied!";
    setTimeout(() => {
      if (copyBtn) copyBtn.textContent = "📋 Copy Text";
    }, 2000);
  }).catch(() => {
    jihanCart.showToast("Could not auto-copy, please select and copy text manually.", "info");
  });
}

function closeOrderConfirmModal(e) {
  const modal = document.getElementById("order-confirm-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
  }
}
