/**
 * ==========================================================================
 * JIHAN DESSERT — PRODUCT CATALOG DATA & LOCALSTORAGE STORE
 * ==========================================================================
 * Default catalog data paired with LocalStorage persistence so changes made
 * in admin.html (Add, Edit, Delete, Reset) sync live with index.html,
 * products.html, and cart.js in the same browser.
 * ==========================================================================
 */

const JIHAN_PRODUCTS_STORAGE_KEY = "jihan_dessert_products_v1";

const DEFAULT_JIHAN_PRODUCTS = [
  {
    id: "jd-001",
    name: "Regal Cheesecake",
    category: "Cheesecake Cups",
    categorySlug: "cheesecake-cups",
    price: 13000,
    shortDesc: "Layers of golden Marie Regal biscuit crumbs and smooth, creamy vanilla cheesecake mousse.",
    fullDesc: "A comforting favorite made with generous layers of finely crushed Marie Regal biscuits paired with velvety, lightly sweetened cream cheese custard. Smooth, milky, and balanced in every spoonful.",
    image: "assets/images/regal-cheesecake.jpg",
    badge: "Bestseller",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Cup (1 serving)",
      ingredients: "Cream cheese, Marie Regal biscuits, fresh milk, whipping cream, butter, vanilla.",
      allergens: "Contains Dairy, Gluten, Soy.",
      storage: "Keep refrigerated (2°C – 4°C). Best enjoyed chilled within 3 days."
    }
  },
  {
    id: "jd-002",
    name: "Red Velvet Cheesecake",
    category: "Cheesecake Cups",
    categorySlug: "cheesecake-cups",
    price: 13000,
    shortDesc: "Vibrant red velvet cake crumbs layered cleanly with rich, silky cream cheese cream.",
    fullDesc: "Alternating layers of moist, cocoa-kissed red velvet sponge crumbs and luscious cream cheese frosting in a neat dessert cup. Elegantly sweet with a signature tangy cheese finish.",
    image: "assets/images/red-velvet-cheesecake.jpg",
    badge: "Favorite",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Cup (1 serving)",
      ingredients: "Red velvet sponge crumbs, cream cheese, fresh dairy cream, cocoa powder, vanilla.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep refrigerated (2°C – 4°C). Best enjoyed chilled within 3 days."
    }
  },
  {
    id: "jd-003",
    name: "Melty Cheese Brownies",
    category: "Brownies Cups",
    categorySlug: "brownies-cups",
    price: 13000,
    shortDesc: "Fudgy chocolate brownie base topped with melty chocolate cream and grated cheddar cheese.",
    fullDesc: "Rich, moist dark chocolate brownie layers smothered in silky melted chocolate ganache and finished with a generous mound of savory grated cheddar cheese for the ultimate sweet-savory harmony.",
    image: "assets/images/melty-cheese-brownies.jpg",
    badge: "Signature",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Cup (1 serving)",
      ingredients: "Dark chocolate, cocoa powder, fudgy brownie base, milk chocolate cream, grated cheddar cheese.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep refrigerated. Let sit 5–10 minutes at room temperature before serving."
    }
  },
  {
    id: "jd-004",
    name: "Cheese Oreo Brownies",
    category: "Brownies Cups",
    categorySlug: "brownies-cups",
    price: 13000,
    shortDesc: "Decadent chocolate brownie cup crowned with half Oreo crumbs and half grated cheese.",
    fullDesc: "Can't choose between Oreo and cheese? Enjoy both in one cup! A fudgy brownie base layered with velvety chocolate cream and topped half-and-half with crunchy Oreo biscuit crumbs and savory grated cheese.",
    image: "assets/images/cheese-oreo-brownies.jpg",
    badge: "Chef's Pick",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Cup (1 serving)",
      ingredients: "Dark chocolate brownie, chocolate ganache, crushed Oreo cookies, grated cheddar cheese.",
      allergens: "Contains Dairy, Eggs, Gluten, Soy.",
      storage: "Keep refrigerated (2°C – 4°C). Best consumed within 3 days."
    }
  },
  {
    id: "jd-005",
    name: "Oreo Cheesecake",
    category: "Cheesecake Cups",
    categorySlug: "cheesecake-cups",
    price: 13000,
    shortDesc: "Alternating layers of crushed Oreo biscuits and creamy cheesecake topped with a whole Oreo.",
    fullDesc: "Crafted for Oreo and cheesecake enthusiasts alike. Multiple layers of rich Oreo cookie crumbs and smooth cream cheese mousse, crowned with a classic whole Oreo cookie on top.",
    image: "assets/images/oreo-cheesecake.jpg",
    badge: "Popular",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Cup (1 serving)",
      ingredients: "Oreo cookies, cream cheese, fresh whipping cream, condensed milk, vanilla.",
      allergens: "Contains Dairy, Gluten, Soy.",
      storage: "Keep refrigerated (2°C – 4°C). Best enjoyed cold."
    }
  },
  {
    id: "jd-006",
    name: "Cheesecuit",
    category: "Dessert Boxes",
    categorySlug: "dessert-boxes",
    price: 13000,
    shortDesc: "Creamy layered biscuit dessert box with cocoa or grated cheese topping and an Oreo.",
    fullDesc: "Our signature square dessert box featuring tender milk-soaked biscuits layered in rich whipped cream cheese, available with cocoa dust or generous grated cheese topping and finished with an Oreo biscuit.",
    image: "assets/images/cheesecuit.jpg",
    badge: "Must Try",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Square Dessert Box (1 serving)",
      ingredients: "Cracker biscuits, cream cheese, fresh milk, whipping cream, Oreo cookie, cocoa / cheddar cheese.",
      allergens: "Contains Dairy, Gluten, Soy.",
      storage: "Keep chilled (2°C – 4°C). Best consumed within 3 days."
    }
  }
];

function slugifyCategory(name) {
  return String(name || "desserts")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "desserts";
}

function normalizeProductRecord(item) {
  const category = (item.category || "Dessert Cups").trim();
  const availability = (item.availability || "In Stock").trim();
  const details = item.details || {};
  return {
    id: item.id || `jd-${Date.now()}`,
    name: String(item.name || "Untitled Dessert").trim(),
    category,
    categorySlug: item.categorySlug || slugifyCategory(category),
    price: Math.max(0, Number(item.price) || 0),
    shortDesc: String(item.shortDesc || "").trim(),
    fullDesc: String(item.fullDesc || item.shortDesc || "").trim(),
    image: String(item.image || "assets/images/cheesecuit.jpg").trim(),
    badge: String(item.badge || "").trim(),
    availability,
    inStock: availability !== "Out of Stock",
    isFeatured: Boolean(item.isFeatured),
    details: {
      portion: String(details.portion || "1 serving").trim(),
      ingredients: String(details.ingredients || "-").trim(),
      allergens: String(details.allergens || "-").trim(),
      storage: String(details.storage || "Keep refrigerated (2°C – 4°C).").trim()
    }
  };
}

function loadJihanProducts() {
  try {
    const raw = localStorage.getItem(JIHAN_PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeProductRecord);
      }
    }
  } catch (e) {
    console.warn("Could not load products from localStorage:", e);
  }
  return DEFAULT_JIHAN_PRODUCTS.map(p => normalizeProductRecord({ ...p, details: { ...p.details } }));
}

function buildJihanCategories(products) {
  const map = new Map();
  products.forEach(p => {
    const slug = p.categorySlug || slugifyCategory(p.category);
    if (!map.has(slug)) {
      map.set(slug, { id: slug, name: p.category, count: 0 });
    }
    map.get(slug).count += 1;
  });

  return [
    { id: "all", name: "All Desserts", count: products.length },
    ...Array.from(map.values())
  ];
}

// Active product catalog and categories (kept in sync with LocalStorage)
let JIHAN_PRODUCTS = loadJihanProducts();
let JIHAN_CATEGORIES = buildJihanCategories(JIHAN_PRODUCTS);

function refreshProductMemory(products) {
  const normalized = products.map(normalizeProductRecord);
  JIHAN_PRODUCTS.splice(0, JIHAN_PRODUCTS.length, ...normalized);
  const categories = buildJihanCategories(JIHAN_PRODUCTS);
  JIHAN_CATEGORIES.splice(0, JIHAN_CATEGORIES.length, ...categories);
}

function saveJihanProducts(products) {
  refreshProductMemory(products);
  try {
    localStorage.setItem(JIHAN_PRODUCTS_STORAGE_KEY, JSON.stringify(JIHAN_PRODUCTS));
    return true;
  } catch (e) {
    console.error("Failed to save products to localStorage:", e);
    return false;
  }
}

function resetJihanProducts() {
  try {
    localStorage.removeItem(JIHAN_PRODUCTS_STORAGE_KEY);
  } catch (e) {
    console.warn("Could not remove products key from localStorage:", e);
  }
  refreshProductMemory(DEFAULT_JIHAN_PRODUCTS.map(p => ({ ...p, details: { ...p.details } })));
}
