/* ==========================================================================
   Maison Crème — Catalog, Reviews, Gallery & Store Configuration
   ========================================================================== */

window.BakeryData = {
  brand: {
    name: 'Maison Crème',
    tagline: 'Artisan Bakery & Patisserie',
    phone: '+1 (212) 555-0194',
    whatsappNumber: '12125550194',
    email: 'bonjour@maisoncreme.com',
    address: '248 Mercer Rose Lane, SoHo, New York, NY 10012',
    hours: [
      { days: 'Mon – Fri', time: '7:00 AM – 8:00 PM' },
      { days: 'Saturday', time: '7:30 AM – 9:00 PM' },
      { days: 'Sunday', time: '8:00 AM – 6:00 PM' }
    ],
    freeDeliveryThreshold: 50,
    deliveryFee: 4.95
  },

  categories: [
    { id: 'All', label: 'All Treats', icon: '🥐' },
    { id: 'Cakes', label: 'Cakes', icon: '🎂' },
    { id: 'Cupcakes', label: 'Cupcakes', icon: '🧁' },
    { id: 'Pastries', label: 'Pastries', icon: '🥐' },
    { id: 'Donuts', label: 'Donuts', icon: '🍩' },
    { id: 'Cookies', label: 'Cookies', icon: '🍪' },
    { id: 'Bread', label: 'Bread', icon: '🥖' },
    { id: 'Beverages', label: 'Beverages', icon: '☕' }
  ],

  products: [
    {
      id: 'strawberry-rose-cake',
      name: 'Strawberry Rose Velvet Cake',
      category: 'Cakes',
      price: 48.0,
      rating: 4.9,
      reviewCount: 142,
      popularity: 99,
      featured: true,
      bestSeller: true,
      badge: 'Best Seller',
      image: 'assets/images/cake-strawberry.jpg',
      shortDesc: 'Three tender vanilla sponge layers filled with fresh strawberry compote and airy Swiss meringue buttercream.',
      description: 'Baked fresh every morning with Madagascar vanilla beans, organic strawberries macerated in rosewater, and silky pastel pink Swiss meringue buttercream finished with hand-placed berries and edible rose petals.',
      ingredients: ['Organic Pastry Flour', 'Normandy Cultured Butter', 'Fresh Strawberries', 'Madagascar Vanilla Bean', 'Free-Range Eggs', 'Rosewater', 'Raw Cane Sugar'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['Vegetarian', 'Handcrafted Daily'],
      sizes: [
        { label: '6" (Serves 6–8)', delta: 0 },
        { label: '8" (Serves 12–14)', delta: 16 },
        { label: '10" (Serves 20–24)', delta: 34 }
      ],
      finishes: ['Classic Rose Buttercream', 'Extra Berry Crown (+$6)', 'Eggless Sponge']
    },
    {
      id: 'belgian-truffle-cake',
      name: 'Belgian Dark Chocolate Truffle',
      category: 'Cakes',
      price: 54.0,
      rating: 4.9,
      reviewCount: 186,
      popularity: 98,
      featured: true,
      bestSeller: true,
      badge: 'Chef Signature',
      image: 'assets/images/cake-chocolate.jpg',
      shortDesc: '70% Callebaut dark chocolate sponge layered with whipped espresso ganache and Valrhona cocoa dusting.',
      description: 'An intensely rich yet weightless celebration cake crafted from single-origin 70% Belgian dark chocolate, espresso-kissed sponge, and glossy mirror ganache curls.',
      ingredients: ['70% Belgian Dark Chocolate', 'Organic Heavy Cream', 'Espresso Reduction', 'Dutch-Process Cocoa', 'Cultured Butter', 'Free-Range Eggs'],
      allergens: 'Wheat, Dairy, Eggs, Soy',
      dietary: ['Vegetarian', 'Single-Origin Cocoa'],
      sizes: [
        { label: '6" (Serves 6–8)', delta: 0 },
        { label: '8" (Serves 12–14)', delta: 18 },
        { label: '10" (Serves 20–24)', delta: 38 }
      ],
      finishes: ['Classic Ganache Curls', 'Salted Caramel Drizzle', 'Gold Leaf Celebration']
    },
    {
      id: 'crimson-red-velvet',
      name: 'Velvet Mascarpone Layer Cake',
      category: 'Cakes',
      price: 46.0,
      rating: 4.8,
      reviewCount: 94,
      popularity: 88,
      featured: false,
      bestSeller: false,
      badge: 'Customer Favorite',
      image: 'assets/images/cake-red-velvet.jpg',
      shortDesc: 'Buttermilk cocoa velvet sponge paired with whipped vanilla bean mascarpone cream cheese frosting.',
      description: 'Naturally tinted crimson velvet layers balanced with tangy cultured buttermilk, subtle cocoa depth, and cloud-like whipped mascarpone frosting.',
      ingredients: ['Cultured Buttermilk', 'Fine Cocoa Powder', 'Mascarpone Cheese', 'Cream Cheese', 'Madagascar Vanilla', 'Unsalted Butter'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['Vegetarian'],
      sizes: [
        { label: '6" (Serves 6–8)', delta: 0 },
        { label: '8" (Serves 12–14)', delta: 16 }
      ],
      finishes: ['Whipped Mascarpone', 'White Chocolate Shavings']
    },
    {
      id: 'floral-celebration-cake',
      name: 'Peony & Honey Almond Tier Cake',
      category: 'Cakes',
      price: 88.0,
      rating: 5.0,
      reviewCount: 64,
      popularity: 92,
      featured: false,
      bestSeller: true,
      badge: 'Celebration',
      image: 'assets/images/custom-cake-showcase.jpg',
      shortDesc: 'Two-tier toasted almond and wildflower honey cake finished with botanical buttercream.',
      description: 'Designed for intimate weddings, milestone birthdays, and showers. Delicately scented with roasted almonds, wildflower honey curd, and seasonal edible blooms.',
      ingredients: ['Toasted Almond Flour', 'Wildflower Honey', 'Swiss Meringue Buttercream', 'Lemon Zest', 'Organic Cream'],
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts (Almonds)',
      dietary: ['Bespoke Craft'],
      sizes: [
        { label: 'Two-Tier Petite (Serves 18)', delta: 0 },
        { label: 'Two-Tier Grand (Serves 32)', delta: 45 }
      ],
      finishes: ['Soft Blush Floral', 'Ivory Minimalist']
    },
    {
      id: 'pastel-cupcake-box',
      name: 'Signature Pastel Cupcake Quartet',
      category: 'Cupcakes',
      price: 22.0,
      rating: 4.9,
      reviewCount: 118,
      popularity: 94,
      featured: true,
      bestSeller: true,
      badge: 'Gift Box',
      image: 'assets/images/cupcakes-assorted.jpg',
      shortDesc: 'Box of 6 handcrafted cupcakes in Raspberry Rose, Belgian Fudge, Pistachio Crème, and Vanilla Bean.',
      description: 'Fluffy, moist gourmet cupcakes crowned with tall swirls of Swiss meringue buttercream, berry reductions, and crushed Sicilian pistachios.',
      ingredients: ['Pastry Flour', 'Fresh Raspberries', 'Pistachio Paste', 'Belgian Cocoa', 'Vanilla Bean', 'Cultured Butter'],
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Box of 6', delta: 0 },
        { label: 'Box of 12', delta: 19 },
        { label: 'Party Box of 24', delta: 54 }
      ],
      finishes: ['Assorted Signature', 'All Berry & Rose', 'All Chocolate Lover']
    },
    {
      id: 'vanilla-rose-cupcakes',
      name: 'Madagascar Vanilla Swirl Cupcakes',
      category: 'Cupcakes',
      price: 19.5,
      rating: 4.7,
      reviewCount: 73,
      popularity: 82,
      featured: false,
      bestSeller: false,
      badge: 'Daily Fresh',
      image: 'assets/images/cupcakes-assorted.jpg',
      shortDesc: 'Tender vanilla bean sponge filled with strawberry jam heart and blush pink buttercream.',
      description: 'Our purest expression of classic patisserie—speckled with real vanilla caviar and piped to order each morning.',
      ingredients: ['Madagascar Vanilla Pods', 'Organic Milk', 'Strawberry Preserve', 'Butter', 'Cane Sugar'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Box of 6', delta: 0 },
        { label: 'Box of 12', delta: 17 }
      ],
      finishes: ['Blush Pink Swirl', 'Ivory Pearl Finish']
    },
    {
      id: 'normandy-butter-croissant',
      name: 'Normandy Butter Croissants',
      category: 'Pastries',
      price: 16.0,
      rating: 4.9,
      reviewCount: 215,
      popularity: 97,
      featured: true,
      bestSeller: true,
      badge: 'Baked 6 AM',
      image: 'assets/images/pastry-croissant.jpg',
      shortDesc: '72-hour laminated pastry crafted with AOP Normandy butter for honeycomb flakiness.',
      description: 'Golden, shatteringly crisp crust enclosing tender, airy buttered layers. Served warm from our deck ovens every morning.',
      ingredients: ['French T55 Flour', 'AOP Normandy Cultured Butter', 'Fresh Yeast', 'Sea Salt', 'Raw Milk'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['72h Cold Fermented'],
      sizes: [
        { label: 'Box of 4', delta: 0 },
        { label: 'Box of 8', delta: 14 }
      ],
      finishes: ['Classic Butter', '2 Butter + 2 Pain au Chocolat']
    },
    {
      id: 'berry-custard-tartlet',
      name: 'Wild Berry Crème Tartlets',
      category: 'Pastries',
      price: 24.0,
      rating: 4.8,
      reviewCount: 89,
      popularity: 87,
      featured: false,
      bestSeller: false,
      badge: 'Seasonal',
      image: 'assets/images/pastry-tartlets.jpg',
      shortDesc: 'Crisp almond pâte sucrée shells filled with vanilla bean crème pâtissière and seasonal berries.',
      description: 'Jewel-like patisserie tartlets balanced with velvety custard, bright raspberries, blackberries, and subtle citrus glaze.',
      ingredients: ['Almond Meal', 'Vanilla Crème Pâtissière', 'Fresh Berries', 'Butter Pastry', 'Apricot Glaze'],
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Box of 4 Tartlets', delta: 0 },
        { label: 'Box of 8 Tartlets', delta: 22 }
      ],
      finishes: ['Mixed Seasonal Berry', 'Lemon & Raspberry']
    },
    {
      id: 'parisian-macaron-coffret',
      name: 'Parisian Macaron Coffret',
      category: 'Pastries',
      price: 28.0,
      rating: 4.9,
      reviewCount: 131,
      popularity: 93,
      featured: false,
      bestSeller: true,
      badge: 'Gift Ready',
      image: 'assets/images/pastry-macarons.jpg',
      shortDesc: 'Delicate almond meringue shells in Rose Lychee, Salted Caramel, Pistachio, and Dark Chocolate.',
      description: 'Crisp, smooth shells with tender chewy interiors, piped with artisanal fruit curds and Belgian chocolate ganaches in a keepsake ribbon box.',
      ingredients: ['Blanched Almond Flour', 'Powdered Sugar', 'Egg Whites', 'Pistachio', 'Raspberry', 'Callebaut Chocolate'],
      allergens: 'Eggs, Dairy, Tree Nuts (Almonds, Pistachios)',
      dietary: ['Gluten-Friendly'],
      sizes: [
        { label: 'Coffret of 10', delta: 0 },
        { label: 'Coffret of 20', delta: 24 }
      ],
      finishes: ['Pastel Signature Assortment', 'With Satin Gift Ribbon']
    },
    {
      id: 'rose-brioche-donuts',
      name: 'Rose & Berry Brioche Donuts',
      category: 'Donuts',
      price: 18.0,
      rating: 4.8,
      reviewCount: 105,
      popularity: 90,
      featured: true,
      bestSeller: false,
      badge: 'Morning Pick',
      image: 'assets/images/donuts-glazed.jpg',
      shortDesc: 'Pillowy 24-hour brioche rings dipped in organic strawberry hibiscus glaze and vanilla bean sugar.',
      description: 'Lighter than air yet wonderfully rich, our brioche dough is fermented overnight and hand-dipped in real berry fruit glazes with zero artificial dyes.',
      ingredients: ['Brioche Flour', 'Cultured Butter', 'Fresh Strawberries', 'Hibiscus Petals', 'Vanilla Bean Sugar'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['No Artificial Colors'],
      sizes: [
        { label: 'Box of 4', delta: 0 },
        { label: 'Box of 8', delta: 16 }
      ],
      finishes: ['Rose Berry Glaze', 'Mixed Berry & Vanilla']
    },
    {
      id: 'cocoa-hazelnut-donuts',
      name: 'Belgian Chocolate Glazed Donuts',
      category: 'Donuts',
      price: 19.0,
      rating: 4.9,
      reviewCount: 97,
      popularity: 89,
      featured: false,
      bestSeller: false,
      badge: 'Rich & Glossy',
      image: 'assets/images/donut-chocolate.jpg',
      shortDesc: 'Warm brioche donuts coated in silky dark chocolate praline glaze and toasted hazelnut crunch.',
      description: 'Made for chocolate devotees—velvety dark chocolate glaze meets caramelized Piedmont hazelnuts over pillowy warm brioche.',
      ingredients: ['Brioche Dough', 'Dark Belgian Chocolate', 'Piedmont Hazelnuts', 'Heavy Cream', 'Sea Salt'],
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Box of 4', delta: 0 },
        { label: 'Box of 8', delta: 17 }
      ],
      finishes: ['Dark Chocolate Hazelnut', 'Half Chocolate / Half Glazed']
    },
    {
      id: 'sea-salt-choc-cookies',
      name: 'Brown Butter Sea Salt Cookies',
      category: 'Cookies',
      price: 16.5,
      rating: 5.0,
      reviewCount: 178,
      popularity: 96,
      featured: true,
      bestSeller: true,
      badge: 'Top Rated',
      image: 'assets/images/cookies-artisan.jpg',
      shortDesc: 'Crisp caramelized edges, gooey centers with 66% dark chocolate puddles and flaky Maldon salt.',
      description: 'Toasted nutty brown butter dough rested for 36 hours, studded with hand-chopped Valrhona chocolate feves and finished with crisp sea salt flakes.',
      ingredients: ['Browned Butter', '66% Valrhona Dark Chocolate', 'Muscovado Sugar', 'Maldon Sea Salt', 'Organic Flour'],
      allergens: 'Wheat, Dairy, Eggs, Soy',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Tin of 6 Cookies', delta: 0 },
        { label: 'Tin of 12 Cookies', delta: 15 }
      ],
      finishes: ['Classic Dark Chunk', 'Warm & Gift Wrapped']
    },
    {
      id: 'double-cocoa-pecan-cookies',
      name: 'Double Cocoa Espresso Cookies',
      category: 'Cookies',
      price: 17.5,
      rating: 4.8,
      reviewCount: 68,
      popularity: 84,
      featured: false,
      bestSeller: false,
      badge: 'Fudge Style',
      image: 'assets/images/cookie-pistachio.jpg',
      shortDesc: 'Rich brownie-textured cookies with roasted pecans, white chocolate chunks, and espresso.',
      description: 'Crackly-top dark cocoa cookies baked softly in the center so every bite melts like warm chocolate mousse.',
      ingredients: ['Dutch Cocoa', 'White Chocolate Chunks', 'Roasted Pecans', 'Espresso Powder', 'Butter'],
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Tin of 6 Cookies', delta: 0 },
        { label: 'Tin of 12 Cookies', delta: 16 }
      ],
      finishes: ['Classic Tin', 'Assorted Cookie Duo']
    },
    {
      id: 'country-sourdough-boule',
      name: 'Heritage Country Sourdough',
      category: 'Bread',
      price: 11.5,
      rating: 4.9,
      reviewCount: 154,
      popularity: 91,
      featured: false,
      bestSeller: true,
      badge: '36h Ferment',
      image: 'assets/images/bread-sourdough.jpg',
      shortDesc: 'Blistered, caramelized crust and open honeycombed crumb fermented naturally with wild levain.',
      description: 'Stone-milled organic heirloom wheat and whole rye fermented slowly for 36 hours for deep aroma, gentle tang, and extraordinary keeping quality.',
      ingredients: ['Stone-Milled Organic Wheat', 'Whole Grain Rye', '12-Year Wild Levain', 'Filtered Water', 'Atlantic Sea Salt'],
      allergens: 'Wheat',
      dietary: ['Vegan', 'Naturally Leavened'],
      sizes: [
        { label: 'Whole 900g Boule', delta: 0 },
        { label: 'Two Boules Bundle', delta: 10 }
      ],
      finishes: ['Whole Unsliced Loaf', 'Thick Bakery Sliced']
    },
    {
      id: 'cardamom-cinnamon-buns',
      name: 'Brown Butter Cinnamon Brioche Rolls',
      category: 'Bread',
      price: 19.0,
      rating: 4.9,
      reviewCount: 112,
      popularity: 90,
      featured: false,
      bestSeller: false,
      badge: 'Warm Favorite',
      image: 'assets/images/bread-cinnamon-roll.jpg',
      shortDesc: 'Swirled with Ceylon cinnamon, cardamom sugar, and vanilla mascarpone glaze.',
      description: 'Ultra-soft brioche spirals layered with cinnamon brown-butter filling and poured over with warm vanilla bean cream icing.',
      ingredients: ['Enriched Brioche Dough', 'Ceylon Cinnamon', 'Freshly Ground Cardamom', 'Brown Sugar', 'Mascarpone Glaze'],
      allergens: 'Wheat, Dairy, Eggs',
      dietary: ['Vegetarian'],
      sizes: [
        { label: 'Pan of 4 Rolls', delta: 0 },
        { label: 'Pan of 8 Rolls', delta: 17 }
      ],
      finishes: ['Extra Vanilla Glaze', 'Classic Cardamom Sugar']
    },
    {
      id: 'iced-vanilla-caramel-latte',
      name: 'Iced Salted Caramel Bean Latte',
      category: 'Beverages',
      price: 6.75,
      rating: 4.8,
      reviewCount: 91,
      popularity: 86,
      featured: false,
      bestSeller: false,
      badge: 'Barista Craft',
      image: 'assets/images/beverage-latte.jpg',
      shortDesc: 'Double ristretto of our house-roasted espresso poured over velvety milk and house caramel.',
      description: 'Smooth, nutty specialty espresso balanced with house-simmered Madagascar vanilla caramel and cold-frothed organic milk or oat milk.',
      ingredients: ['Single-Origin Espresso', 'House Salted Caramel', 'Organic Whole or Oat Milk', 'Vanilla Bean'],
      allergens: 'Dairy (Oat Milk option available)',
      dietary: ['Available Dairy-Free'],
      sizes: [
        { label: '12 oz Regular', delta: 0 },
        { label: '16 oz Large', delta: 1.25 }
      ],
      finishes: ['Organic Whole Milk', 'Creamy Oat Milk']
    },
    {
      id: 'ceremonial-rose-matcha',
      name: 'Iced Ceremonial Rose Matcha',
      category: 'Beverages',
      price: 7.25,
      rating: 4.9,
      reviewCount: 83,
      popularity: 88,
      featured: false,
      bestSeller: false,
      badge: 'Signature Drink',
      image: 'assets/images/beverage-matcha.jpg',
      shortDesc: 'First-harvest Uji ceremonial matcha whisked over silky oat milk and subtle rose cream.',
      description: 'Vibrant stone-ground Japanese green tea whisked to order with bamboo chasen, layered over chilled milk and a touch of floral rose syrup.',
      ingredients: ['Uji Ceremonial Matcha', 'Oat or Whole Milk', 'Organic Rose Syrup', 'Filtered Ice'],
      allergens: 'None with Oat Milk',
      dietary: ['Vegan Option', 'Antioxidant Rich'],
      sizes: [
        { label: '12 oz Regular', delta: 0 },
        { label: '16 oz Large', delta: 1.25 }
      ],
      finishes: ['Creamy Oat Milk', 'Organic Whole Milk', 'Lightly Sweetened']
    }
  ],

  reviews: [
    {
      name: 'Camille Laurent',
      tag: 'Verified Custom Cake Client',
      rating: 5,
      quote: 'The Strawberry Rose Velvet Cake was the centerpiece of my sister’s bridal brunch. Not overly sweet—just pure cream, real berries, and pillowy sponge.'
    },
    {
      name: 'Daniel & Maya Brooks',
      tag: 'Weekend Regulars',
      rating: 5,
      quote: 'Walking in at 7:30 AM for warm Normandy croissants and iced rose matcha has become our favorite ritual. The flakiness is unmatched in the city.'
    },
    {
      name: 'Sofia Alverez',
      tag: 'Online Delivery Customer',
      rating: 5,
      quote: 'Ordered a last-minute chocolate truffle cake and pastel cupcake box—everything arrived in pristine chilled packaging within two hours!'
    }
  ],

  gallery: [
    {
      image: 'assets/images/hero-bakery.jpg',
      caption: 'Morning Harvest Counter — Croissants, Sourdough & Berry Cake',
      meta: '@maisoncreme.bakery · 1.4k likes'
    },
    {
      image: 'assets/images/cake-strawberry.jpg',
      caption: 'Hand-piped Strawberry Rose Velvet Cake',
      meta: '@maisoncreme.bakery · 982 likes'
    },
    {
      image: 'assets/images/pastry-croissant.jpg',
      caption: '72-Hour Laminated AOP Butter Croissants',
      meta: '@maisoncreme.bakery · 1.1k likes'
    },
    {
      image: 'assets/images/pastry-macarons.jpg',
      caption: 'Pastel Parisian Macaron Gift Coffrets',
      meta: '@maisoncreme.bakery · 864 likes'
    },
    {
      image: 'assets/images/cupcakes-assorted.jpg',
      caption: 'Fresh Swirls of Raspberry & Pistachio Buttercream',
      meta: '@maisoncreme.bakery · 740 likes'
    },
    {
      image: 'assets/images/custom-cake-showcase.jpg',
      caption: 'Bespoke Botanical Wedding & Milestone Tiers',
      meta: '@maisoncreme.bakery · 1.6k likes'
    },
    {
      image: 'assets/images/donuts-glazed.jpg',
      caption: 'Brioche Rings in Organic Hibiscus Berry Glaze',
      meta: '@maisoncreme.bakery · 695 likes'
    },
    {
      image: 'assets/images/cookies-artisan.jpg',
      caption: 'Warm Brown Butter Sea Salt Cookie Batches',
      meta: '@maisoncreme.bakery · 1.2k likes'
    }
  ],

  customCakeOptions: {
    sizes: [
      { id: '6-inch', label: '6" Petite (Serves 6–8)', price: 58 },
      { id: '8-inch', label: '8" Classic (Serves 12–15)', price: 78 },
      { id: '10-inch', label: '10" Grand (Serves 20–25)', price: 105 },
      { id: '2-tier', label: 'Two-Tier Celebration (Serves 32+)', price: 165 }
    ],
    flavors: [
      { id: 'vanilla-berry', label: 'Madagascar Vanilla & Strawberry Compote', delta: 0 },
      { id: 'belgian-choco', label: '70% Belgian Dark Chocolate Ganache', delta: 8 },
      { id: 'red-velvet', label: 'Velvet Cocoa & Whipped Mascarpone', delta: 6 },
      { id: 'pistachio-rose', label: 'Sicilian Pistachio & Rosewater Cream', delta: 12 },
      { id: 'lemon-elder', label: 'Meyer Lemon Curd & Elderflower', delta: 6 }
    ],
    designs: [
      { id: 'pastel-floral', label: 'Pastel Blush & Fresh Blooms', delta: 14, image: 'assets/images/custom-cake-showcase.jpg' },
      { id: 'berry-crown', label: 'Berry Crown & Rose Petals', delta: 8, image: 'assets/images/cake-strawberry.jpg' },
      { id: 'chocolate-luxe', label: 'Dark Ganache & Gold Leaf', delta: 12, image: 'assets/images/cake-chocolate.jpg' },
      { id: 'minimal-ivory', label: 'Minimalist Ivory Ribbon Swirl', delta: 0, image: 'assets/images/cake-red-velvet.jpg' }
    ],
    dietary: [
      { id: 'classic', label: 'Classic Patisserie Recipe', delta: 0 },
      { id: 'eggless', label: 'Eggless Sponge Craft', delta: 6 },
      { id: 'gluten-friendly', label: 'Almond Flour Gluten-Friendly', delta: 10 }
    ]
  },

  promoCodes: {
    SWEET10: { rate: 0.10, label: '10% Welcome Bakery Discount' },
    BONJOUR15: { rate: 0.15, label: '15% Celebration Special' }
  }
};
