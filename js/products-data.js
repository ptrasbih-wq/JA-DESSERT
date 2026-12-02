/**
 * ==========================================================================
 * JIHAN DESSERT — PRODUCT CATALOG DATA
 * ==========================================================================
 * This dataset contains curated dessert offerings with realistic descriptions,
 * prices in Indonesian Rupiah (IDR), category tags, dietary details, and high-res
 * photography links. All entries can be edited or expanded as needed.
 * ==========================================================================
 */

const JIHAN_PRODUCTS = [
  {
    id: "jd-001",
    name: "Classic Italian Tiramisu Box",
    category: "Dessert Boxes",
    categorySlug: "dessert-boxes",
    price: 65000,
    shortDesc: "Layers of espresso-soaked ladyfingers, velvety mascarpone cream, and Dutch cocoa dust.",
    fullDesc: "Crafted following an authentic Italian recipe, our signature tiramisu balances rich espresso notes with airy, pillowy mascarpone cream. Finished with a delicate dusting of premium dark Dutch cocoa powder.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Single Box (approx. 280g / 1-2 servings)",
      ingredients: "Mascarpone cheese, espresso coffee, pasteurized eggs, ladyfingers, dark cocoa.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep refrigerated (2°C – 4°C). Best consumed within 3 days."
    }
  },
  {
    id: "jd-002",
    name: "Belgian Chocolate Ganache Cake",
    category: "Artisan Cakes",
    categorySlug: "artisan-cakes",
    price: 45000,
    shortDesc: "Decadent dark chocolate sponge layered with smooth 70% Belgian chocolate ganache.",
    fullDesc: "An indulgence for true chocolate devotees. Ultra-moist dark chocolate chiffon sponge enrobed in a glossy 70% Belgian dark chocolate ganache, sprinkled with sea salt flakes and edible gold leaf.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    badge: "Signature",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Generous Slice (approx. 180g)",
      ingredients: "70% Belgian dark chocolate, Dutch cocoa, European butter, fresh dairy cream, unbleached flour.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep chilled. Let sit at room temperature for 10 minutes before indulging."
    }
  },
  {
    id: "jd-003",
    name: "Rose Berry Chiffon Petite",
    category: "Artisan Cakes",
    categorySlug: "artisan-cakes",
    price: 185000,
    shortDesc: "Airy pink chiffon infused with rosewater essence and filled with wild berry compote.",
    fullDesc: "Our signature feminine creation. Feather-light rose-scented chiffon cake layered with house-made raspberry and strawberry compote, frosted in silky pastel dusty rose Chantilly cream.",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80",
    badge: "Chef's Pick",
    availability: "Pre-Order 1 Day",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Petite Cake (12 cm diameter / 3-4 servings)",
      ingredients: "Natural rosewater, raspberries, strawberries, organic eggs, cane sugar, whipped dairy cream.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep refrigerated. Best enjoyed chilled on the day of delivery."
    }
  },
  {
    id: "jd-004",
    name: "Matcha White Chocolate Tres Leches",
    category: "Dessert Boxes",
    categorySlug: "dessert-boxes",
    price: 70000,
    shortDesc: "Uji matcha soaked sponge with triple milk infusion and light mascarpone whip.",
    fullDesc: "Japanese ceremonial-grade Uji matcha steeped in a blend of three rich milks, soaked into a fluffy sponge cake and crowned with white chocolate curls and pure matcha dusting.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Dessert Tub (approx. 300g)",
      ingredients: "Uji ceremonial matcha, condensed milk, evaporated milk, fresh whole milk, eggs, flour.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Keep chilled. Shelf life: 3 days in refrigerator."
    }
  },
  {
    id: "jd-005",
    name: "Chunky NYC Red Velvet Cookies",
    category: "Soft Cookies & Macarons",
    categorySlug: "cookies-macarons",
    price: 32000,
    shortDesc: "Crisp outer crust with a gooey cream cheese center and Belgian white chocolate chips.",
    fullDesc: "A New York style thick and chunky cookie. Deep crimson cocoa dough loaded with white chocolate chunks and stuffed with a tangy, molten cream cheese core.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
    badge: "Favorite",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "1 Large Cookie (110g)",
      ingredients: "Cream cheese, French butter, cocoa powder, white chocolate chips, brown sugar.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Room temperature in airtight container for 4 days, or warm up for 15s in microwave."
    }
  },
  {
    id: "jd-006",
    name: "Artisan Macaron Box (Set of 6)",
    category: "Soft Cookies & Macarons",
    categorySlug: "cookies-macarons",
    price: 95000,
    shortDesc: "Six handcrafted French macarons: Rose Lychee, Salted Caramel, Earl Grey, Pistachio, Vanilla, and Dark Choc.",
    fullDesc: "Crispy meringue shells made from California almond flour with chewy centers, filled with rich ganaches and fruit curd centers. Elegantly packaged in a signature blush ribbon box.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80",
    badge: "Gift Choice",
    availability: "In Stock",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Gift Box of 6 macarons",
      ingredients: "Almond flour, egg whites, icing sugar, white chocolate, fruit purées, pistachio paste, tea leaves.",
      allergens: "Contains Tree Nuts (Almonds, Pistachio), Dairy, Eggs.",
      storage: "Keep chilled in refrigerator. Consume within 5 days."
    }
  },
  {
    id: "jd-007",
    name: "Silky Mango Vanilla Panna Cotta",
    category: "Puddings & Parfaits",
    categorySlug: "puddings-parfaits",
    price: 38000,
    shortDesc: "Silky Madagascar vanilla bean panna cotta topped with fresh honey mango compote.",
    fullDesc: "Melt-in-your-mouth Italian cooked cream infused with authentic Madagascar bourbon vanilla beans, topped with a vibrant, refreshing tropical mango and passionfruit coulis.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
    badge: "Refreshing",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "Glass Jar (approx. 175ml)",
      ingredients: "Fresh cream, milk, gelatin, Madagascar vanilla pod, sweet mango purée.",
      allergens: "Contains Dairy.",
      storage: "Store upright in refrigerator (2°C – 4°C). Consume within 48 hours."
    }
  },
  {
    id: "jd-008",
    name: "Lotus Biscoff Caramel Pudding",
    category: "Puddings & Parfaits",
    categorySlug: "puddings-parfaits",
    price: 42000,
    shortDesc: "Layers of smooth caramel custard, whipped cream, and crunchy Lotus Biscoff crumble.",
    fullDesc: "A crowd pleaser featuring layers of smooth butterscotch-caramel custard, buttery crushed Lotus Biscoff speculoos biscuits, and a generous swirl of caramelized Biscoff spread.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    badge: "Sweet Tooth",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "Dessert Cup (approx. 200ml)",
      ingredients: "Lotus Biscoff cookies, Biscoff spread, heavy cream, milk, vanilla, egg yolk, caramel.",
      allergens: "Contains Dairy, Gluten, Soy.",
      storage: "Keep refrigerated. Best enjoyed cold."
    }
  },
  {
    id: "jd-009",
    name: "Basque Burnt Cheesecake (Mini)",
    category: "Artisan Cakes",
    categorySlug: "artisan-cakes",
    price: 85000,
    shortDesc: "Caramelized charred exterior with an ultra-creamy, custard-like center.",
    fullDesc: "Baked at high heat to achieve the iconic caramelized burnt crust that contrasts with a soft, molten, and rich cream cheese interior. Flavored with fresh lemon zest and pure vanilla.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    badge: "Signature",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "Individual Round (10 cm / 1-2 servings)",
      ingredients: "Philadelphia cream cheese, heavy cream, organic eggs, sugar, Madagascar vanilla.",
      allergens: "Contains Dairy, Eggs.",
      storage: "Keep chilled. Serve cool or at slight room temperature."
    }
  },
  {
    id: "jd-010",
    name: "Celebration Sweet Hamper Box",
    category: "Dessert Boxes",
    categorySlug: "dessert-boxes",
    price: 260000,
    shortDesc: "Deluxe gift box with 1 Tiramisu, 4 Macarons, 2 NYC Cookies, and customized greeting card.",
    fullDesc: "The ultimate dessert gifting experience for birthdays, anniversaries, and special moments. Elegantly curated in our signature dusty rose box, tied with satin ribbon and personalized calligraphy card.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    badge: "Gift Set",
    availability: "Pre-Order 2 Days",
    inStock: true,
    isFeatured: true,
    details: {
      portion: "Full Gifting Hamper Box (serves 3-5)",
      ingredients: "Variety of handcrafted desserts including dairy, eggs, gluten, and tree nuts.",
      allergens: "Contains Dairy, Eggs, Gluten, Nuts.",
      storage: "Store items chilled upon arrival. Consume within 3 days."
    }
  },
  {
    id: "jd-011",
    name: "Strawberry Shortcake Dream",
    category: "Artisan Cakes",
    categorySlug: "artisan-cakes",
    price: 52000,
    shortDesc: "Fluffy Japanese sponge cake with fresh Korean strawberries and light vanilla cream.",
    fullDesc: "Light as a cloud, this traditional Japanese-style shortcake pairs tender sponge layers with fresh sliced strawberries and unsweetened fresh dairy whipped cream.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    badge: "Seasonal",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "Generous Slice (approx. 165g)",
      ingredients: "Fresh strawberries, pasture-raised eggs, unbleached flour, dairy cream, sugar.",
      allergens: "Contains Dairy, Eggs, Gluten.",
      storage: "Refrigerate immediately. Consume within 24-48 hours."
    }
  },
  {
    id: "jd-012",
    name: "Triple Chocolate Sea Salt Cookie",
    category: "Soft Cookies & Macarons",
    categorySlug: "cookies-macarons",
    price: 30000,
    shortDesc: "Fudgy dark chocolate dough with milk, dark, and semi-sweet chunks topped with Maldon sea salt.",
    fullDesc: "Brownie-like texture in cookie form. Loaded with three varieties of chocolate chunks and sprinkled with crunchy flakes of hand-harvested Maldon sea salt to balance sweetness.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80",
    badge: "Must Try",
    availability: "In Stock",
    inStock: true,
    isFeatured: false,
    details: {
      portion: "1 Large Cookie (105g)",
      ingredients: "Dutch cocoa, dark chocolate chunks, milk chocolate, butter, brown sugar, sea salt.",
      allergens: "Contains Dairy, Eggs, Gluten, Soy.",
      storage: "Keep in airtight jar for up to 5 days. Warm 10 seconds for gooey center."
    }
  }
];

// Available categories for filtering
const JIHAN_CATEGORIES = [
  { id: "all", name: "All Desserts", count: JIHAN_PRODUCTS.length },
  { id: "artisan-cakes", name: "Artisan Cakes", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "artisan-cakes").length },
  { id: "dessert-boxes", name: "Dessert Boxes", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "dessert-boxes").length },
  { id: "cookies-macarons", name: "Cookies & Macarons", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "cookies-macarons").length },
  { id: "puddings-parfaits", name: "Puddings & Parfaits", count: JIHAN_PRODUCTS.filter(p => p.categorySlug === "puddings-parfaits").length }
];
