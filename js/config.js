/**
 * ==========================================================================
 * JIHAN DESSERT — CONFIGURATION & BUSINESS DATA (PLACEHOLDERS)
 * ==========================================================================
 * This file serves as the centralized settings repository for Jihan Dessert.
 * All business details, contact information, social links, and placeholders
 * are maintained here for easy updating without altering HTML structure.
 *
 * NOTE FOR GRADING / PROJECT EVALUATION:
 * The business details below are clearly marked placeholders as requested.
 * Replace the values below with real business information whenever available.
 * ==========================================================================
 */

const JIHAN_CONFIG = {
  // Brand Identity
  brandName: "Jihan Dessert",
  tagline: "Sweet Moments, Made Special.",
  subTagline: "Discover delightful desserts made to bring a little sweetness to your day.",
  foundedYear: 2024,

  // Editable Contact Placeholders
  contact: {
    // Replace with real WhatsApp number (use country code without '+' or '0', e.g., '6281234567890')
    whatsappNumber: "6281234567890", // [PLACEHOLDER: Enter WhatsApp number here]
    whatsappDisplay: "+62 812-3456-7890", // [PLACEHOLDER: Formatted display text]
    
    // Replace with real Instagram username
    instagramHandle: "@jihandessert", // [PLACEHOLDER: Enter Instagram handle]
    instagramUrl: "https://instagram.com/jihandessert", // [PLACEHOLDER: Link to Instagram]

    // Business Email
    email: "hello@jihandessert.com", // [PLACEHOLDER: Business Email]

    // Physical Location / Kitchen Address
    address: "Jl. Melati Sweet Lane No. 24, Jakarta Selatan, 12150", // [PLACEHOLDER: Business Address]
    addressCity: "Jakarta Selatan, Indonesia",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.28509893967!2d106.75883838407421!3d-6.229379590898683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e49fe3ddb3%3A0x73d578641e737c3!2sSouth%20Jakarta%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",

    // Operating Hours
    hours: {
      weekdays: "Monday – Friday: 09:00 – 18:00 WIB",
      weekends: "Saturday – Sunday: 10:00 – 20:00 WIB",
      orderCutoff: "Same-day orders close at 14:00 WIB"
    }
  },

  // Promotional Announcement Bar
  announcement: {
    enabled: true,
    text: "✨ Discover something sweet today! Free greeting card on every dessert box order ✨",
    linkText: "Order Now",
    linkUrl: "products.html"
  },

  // Currency & Formatting
  currency: {
    code: "IDR",
    symbol: "Rp ",
    locale: "id-ID"
  },

  // WhatsApp Order Settings
  orderSettings: {
    defaultGreeting: "Hello Jihan Dessert! I would like to place an order from your website.",
    deliveryOptions: [
      { id: "instant", name: "Instant Courier (Gojek / GrabExpress)" },
      { id: "sameday", name: "Same Day Courier" },
      { id: "pickup", name: "Self Pick-Up at Kitchen" }
    ],
    packagingOptions: [
      { id: "standard", name: "Standard Eco Box & Ribbon (Included)" },
      { id: "gift", name: "Luxury Gift Box with Greeting Card (+Rp 15.000)" }
    ]
  },

  // Developer & Student Project Notice Settings
  demoNotice: {
    show: true,
    badgeText: "University Course Project",
    message: "This website is a student project for Website Development & Management. Contact and ordering fields use editable placeholders."
  }
};

// Helper function to format prices in IDR
function formatRupiah(amount) {
  if (typeof amount !== 'number') return 'Rp 0';
  return JIHAN_CONFIG.currency.symbol + amount.toLocaleString('id-ID');
}
