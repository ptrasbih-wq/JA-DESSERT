# 🍰 Jihan Dessert — Official Website & E-Commerce Platform

> **University Course Project:** Website Development and Management  
> **Business Category:** Food & Beverage — Artisanal Dessert  
> **Brand Name:** Jihan Dessert  
> **Target Audience:** Dessert lovers, gift shoppers, and celebration planners  

---

## 🌸 1. Project Overview

**Jihan Dessert** is a responsive, modern company profile and e-commerce website crafted for an artisanal patisserie specializing in gourmet cakes, dessert boxes, chunky NYC cookies, and chilled puddings.

The platform combines a visual brand profile with a complete e-commerce experience:
- **Digital Brand Identity:** Feminine, sweet, elegant, and minimalist aesthetic.
- **Dynamic Product Catalog:** Live category filtering, instant keyword search, price sorting, and detailed quick-view specification modals.
- **Shopping Cart & Basket:** Persistent client-side cart (`localStorage`), quantity management, and delivery date/time preference selection.
- **Integrated WhatsApp Ordering System:** Automatically formats order details (products, quantities, subtotals, packaging, delivery address, and greeting card messages) into a structured WhatsApp message ready for direct customer-to-bakery confirmation.
- **Editable Placeholders:** In strict accordance with project guidelines, all business contact numbers, physical addresses, Instagram handles, and business stories use clearly labeled placeholders that can be customized in seconds.

---

## 🎨 2. Visual Identity & Design System

The visual design system embodies a delicate, feminine, and sophisticated sweet palette:

| Color Role | Hex Code | Swatch Preview | Usage |
| :--- | :--- | :---: | :--- |
| **Soft Pink** | `#F8E8EC` | 🌸 | Section tags, active badges, soft cards, cart icons |
| **Cream** | `#FFF6ED` | 🍦 | Page background, alternating sections |
| **White** | `#FFFFFF` | ⚪ | Cards, modals, contrast surfaces, crisp containers |
| **Dusty Rose** | `#B9858C` | 🌹 | Primary buttons, active tabs, accents, links |
| **Warm Brown** | `#594448` | 🍫 | Headings, hero typography, icons, branding |
| **Deep Warm Brown** | `#3E2F32` | ☕ | High-contrast body text, footer background (`#2F2225`) |

### Typography
- **Headings & Display:** `Playfair Display` (Classic, elegant, serif)
- **Body & Controls:** `Plus Jakarta Sans` (Clean, modern, highly legible sans-serif)

### Component Design
- **Card Radii:** Soft `16px` – `28px` rounded corners.
- **Shadows:** Multi-layered, soft ambient shadows (`0 8px 24px rgba(89, 68, 72, 0.08)`).
- **Whitespace:** Generous padding and breathing room for a premium boutique look.

---

## 📂 3. File & Directory Structure

```text
Jihan Dessert Web/
├── index.html                  # Homepage (Hero, Featured, About, Pillars, Testimonials, CTA, Footer)
├── about.html                  # About Us (Story, Vision & Mission, Core Values, Signature Touch)
├── products.html               # Product Catalog (Search, Category Filter, Sort, Quick View Modal)
├── gallery.html                # Photo Gallery (Filterable, Interactive Lightbox Viewer)
├── contact.html                # Contact Page (Form with WhatsApp generation, Map, FAQ)
├── cart.html                   # Dedicated Review & WhatsApp Checkout Page
├── README.md                   # Complete Project Documentation & Customization Manual
├── css/
│   ├── style.css               # Core Design System, Variables, Layouts & Components
│   └── responsive.css          # Mobile & Tablet Breakpoint Optimizations
├── js/
│   ├── config.js               # Centralized Business Settings & Editable Placeholders
│   ├── products-data.js        # Dessert Catalog Database (12 Items with IDs, Specs & Photos)
│   ├── cart.js                 # LocalStorage Cart Manager, Drawer & Toast Notifications
│   ├── whatsapp-checkout.js    # Form Validation, Packaging Addon & WhatsApp Formulator
│   └── main.js                 # Global Scripts, Mobile Nav, Quick View, Modals, Lightbox
└── assets/
    ├── images/                 # Local image assets / fallbacks
    └── icons/                  # SVG and brand iconography
```

---

## 🚀 4. How to Run Locally

Because this project is built with clean, zero-dependency modern HTML5, CSS3, and ES6 JavaScript:

### Option A: Direct Open (Easiest)
Simply double-click `index.html` in your file explorer to open it directly in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option B: Local Python HTTP Server
Open PowerShell in the project directory and run:
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

### Option C: VS Code Live Server
Right-click `index.html` in VS Code and choose **"Open with Live Server"**.

---

## ⚙️ 5. Customizing Placeholders (Step-by-Step)

All real-world business details are separated into clean configuration files so you never have to search through HTML files to update them.

### 1. Update Contact Information & WhatsApp Number
Open **`js/config.js`**:
```javascript
contact: {
  // Replace with your real WhatsApp number (Country code without '+' or '0')
  whatsappNumber: "6281234567890", 
  whatsappDisplay: "+62 812-3456-7890", 
  
  // Replace with your Instagram username
  instagramHandle: "@jihandessert", 
  instagramUrl: "https://instagram.com/jihandessert",

  // Business Email & Physical Address
  email: "hello@jihandessert.com",
  address: "Jl. Melati Sweet Lane No. 24, Jakarta Selatan, 12150",
  ...
}
```

### 2. Update Products & Prices
Open **`js/products-data.js`**:
Each item can have its name, price, portion, ingredients, allergens, and image URL edited:
```javascript
{
  id: "jd-001",
  name: "Classic Italian Tiramisu Box",
  category: "Dessert Boxes",
  price: 65000, // Price in IDR
  shortDesc: "Layers of espresso-soaked ladyfingers, velvety mascarpone cream...",
  image: "https://your-image-url.com/tiramisu.jpg",
  availability: "In Stock"
}
```

### 3. Update the Business Origin Story
Open **`about.html`** and locate the highlighted box:
```html
<div class="editable-placeholder-box">
  <span class="editable-tag">Editable Business Story Placeholder</span>
  <p>[Insert your real founder's background or business history here]</p>
</div>
```

---

## 📱 6. WhatsApp Ordering Flow

```mermaid
flowchart TD
    A["Customer Browses Products"] --> B["Adds Desserts to Cart"]
    B --> C["Views Cart Drawer or cart.html"]
    C --> D["Fills Customer Name, Phone, Delivery Method & Date"]
    D --> E["Selects Packaging: Standard (Free) or Deluxe (+Rp 15k)"]
    E --> F["Clicks 'Proceed to WhatsApp Checkout'"]
    F --> G["Reviews Formatted Order Preview Modal"]
    G --> H["WhatsApp Opens with Pre-filled Order Text"]
    H --> I["Baker Confirms Availability, Delivery Fee & Payment Details"]
```

### Generated Message Format:
```text
🧁 *NEW ORDER — JIHAN DESSERT*
━━━━━━━━━━━━━━━━━━━━━━
*Customer Details*
• Name: Jessica Olivia
• WhatsApp / Phone: 08123456789
• Delivery Option: Instant Courier (Gojek / GrabExpress)
• Requested Date: 2026-11-22
• Requested Time: 14:00 – 16:00 WIB
• Destination Address: Jl. Melati No. 45, Kebayoran Baru, Jakarta
• Packaging: Deluxe Gift Box & Calligraphy Card (+Rp 15.000)

📦 *ORDER ITEMS:*
1. *Classic Italian Tiramisu Box*
   Qty: 2x @ Rp 65.000 = Rp 130.000
2. *Belgian Chocolate Ganache Cake*
   Qty: 1x @ Rp 45.000 = Rp 45.000

━━━━━━━━━━━━━━━━━━━━━━
*Estimated Subtotal:* Rp 175.000
*Delivery Fee:* To be confirmed by admin
*Grand Total:* ~Rp 190.000 (Excl. delivery)
━━━━━━━━━━━━━━━━━━━━━━
*Special Note / Greeting Card:* "Happy Birthday Sarah! Wishing you endless sweetness! - Jess"

Kindly confirm availability and payment details. Thank you! ✨
```

---

## 🎓 7. Academic Course Criteria Compliance

- **Website Planning & Architecture:** Clean multi-page site map with intuitive navigation across Home, About Us, Products, Gallery, Contact, and Cart.
- **Design System & Aesthetics:** Complies strictly with the specified color palette (#F8E8EC, #FFF6ED, #FFFFFF, #B9858C, #594448) with high-contrast, accessible typography.
- **Product Management:** Complete 12-item dessert catalog with categories, instant search, price sorting, and quick-view modals detailing allergens and shelf life.
- **E-Commerce Functionality:** Persistent cart state using `localStorage`, real-time Rupiah calculations, add-on packaging calculation, and 1-click WhatsApp order generator.
- **Honesty & Integrity Guidelines:** Customer testimonials section uses a dignified empty-state invitation rather than fabricated reviews.
- **Maintainability:** Completely modular codebase with separated concerns (CSS, JS config, product data, checkout logic).
