/**
 * ==========================================================================
 * JIHAN DESSERT — PRODUCT CATALOG DATA
 * ==========================================================================
 * Official Jihan Dessert menu featuring authentic product photography,
 * menu names, descriptions, dietary details, and Indonesian Rupiah (IDR) pricing.
 * ==========================================================================
 */

const JIHAN_PRODUCTS = [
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

// Available categories for filtering
const JIHAN_CATEGORIES = [
  { id: "all", name: "All Desserts", count: JIHAN_PRODUCTS.length },
  { id: "cheesecake-cups", name: "Cheesecake Cups", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "cheesecake-cups").length },
  { id: "brownies-cups", name: "Brownies Cups", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "brownies-cups").length },
  { id: "dessert-boxes", name: "Dessert Boxes", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "dessert-boxes").length }
];
