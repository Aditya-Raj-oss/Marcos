export const CATEGORIES = [
  "All", "Burgers", "Chicken", "Wraps", "Sides", "Beverages", "Desserts", "Combos"
];

export const MENU_ITEMS = [
  // BURGERS
  {
    id: 1, category: "Burgers", isVeg: false,
    name: "Classic Smash Burger",
    desc: "Double smashed patty, cheddar, pickles, special marcos sauce",
    price: 299, badge: "Bestseller",
    emoji: "🍔"
  },
  {
    id: 2, category: "Burgers", isVeg: false,
    name: "Spicy Inferno Burger",
    desc: "Crispy chicken fillet, ghost pepper mayo, jalapeños, lettuce",
    price: 329, badge: "Spicy 🔥",
    emoji: "🌶️"
  },
  {
    id: 3, category: "Burgers", isVeg: true,
    name: "Veg Garden Burger",
    desc: "Black bean patty, avocado, tomato, vegan mayo, brioche bun",
    price: 249, badge: null,
    emoji: "🥑"
  },
  {
    id: 4, category: "Burgers", isVeg: false,
    name: "BBQ Bacon Stack",
    desc: "Triple patty, smoked bacon, BBQ sauce, caramelised onions",
    price: 399, badge: "New",
    emoji: "🥓"
  },
  {
    id: 5, category: "Burgers", isVeg: true,
    name: "Paneer Tikka Burger",
    desc: "Grilled paneer, mint chutney, onion rings, sesame bun",
    price: 269, badge: null,
    emoji: "🧆"
  },
  {
    id: 6, category: "Burgers", isVeg: false,
    name: "Truffle Mushroom Burger",
    desc: "Beef patty, truffle aioli, portobello mushroom, gruyère",
    price: 359, badge: "Chef's Pick",
    emoji: "🍄"
  },

  // CHICKEN
  {
    id: 7, category: "Chicken", isVeg: false,
    name: "Crispy Fried Chicken (2pc)",
    desc: "Secret 11-spice coating, juicy inside, golden outside",
    price: 269, badge: "Bestseller",
    emoji: "🍗"
  },
  {
    id: 8, category: "Chicken", isVeg: false,
    name: "Buffalo Hot Wings (6pc)",
    desc: "Tangy buffalo sauce, blue cheese dip, celery sticks",
    price: 229, badge: "Spicy 🔥",
    emoji: "🔥"
  },
  {
    id: 9, category: "Chicken", isVeg: false,
    name: "Grilled Herb Chicken",
    desc: "Rosemary & thyme marinated, served with chimichurri",
    price: 289, badge: null,
    emoji: "🥩"
  },
  {
    id: 10, category: "Chicken", isVeg: false,
    name: "Popcorn Chicken (L)",
    desc: "Bite-sized crispy pieces, honey mustard dip",
    price: 179, badge: null,
    emoji: "🍿"
  },

  // WRAPS
  {
    id: 11, category: "Wraps", isVeg: false,
    name: "Zinger Chicken Wrap",
    desc: "Spicy chicken strips, coleslaw, sriracha, tortilla",
    price: 199, badge: null,
    emoji: "🌯"
  },
  {
    id: 12, category: "Wraps", isVeg: true,
    name: "Falafel Veggie Wrap",
    desc: "Crispy falafel, tzatziki, cucumber, fresh herbs",
    price: 169, badge: null,
    emoji: "🫔"
  },
  {
    id: 13, category: "Wraps", isVeg: false,
    name: "Smoky BBQ Chicken Wrap",
    desc: "Pulled BBQ chicken, pickled jalapeño, crispy onions",
    price: 219, badge: "New",
    emoji: "🥙"
  },

  // SIDES
  {
    id: 14, category: "Sides", isVeg: true,
    name: "Loaded Cheese Fries",
    desc: "Crinkle fries, nacho cheese, jalapeños, sour cream",
    price: 149, badge: "Bestseller",
    emoji: "🍟"
  },
  {
    id: 15, category: "Sides", isVeg: true,
    name: "Classic Coleslaw",
    desc: "Creamy homemade coleslaw, apple & raisin",
    price: 79, badge: null,
    emoji: "🥗"
  },
  {
    id: 16, category: "Sides", isVeg: true,
    name: "Corn on the Cob",
    desc: "Grilled, butter basted, paprika dusted",
    price: 99, badge: null,
    emoji: "🌽"
  },
  {
    id: 17, category: "Sides", isVeg: true,
    name: "Onion Rings (8pc)",
    desc: "Beer battered, golden, chipotle mayo",
    price: 119, badge: null,
    emoji: "🧅"
  },

  // BEVERAGES
  {
    id: 18, category: "Beverages", isVeg: true,
    name: "Classic Cola (L)",
    desc: "Chilled Coca-Cola, ice, lemon wedge, 500ml",
    price: 79, badge: null,
    emoji: "🥤"
  },
  {
    id: 19, category: "Beverages", isVeg: true,
    name: "Fresh Lime Soda",
    desc: "Hand-squeezed lime, mint, soda — sweet or salted",
    price: 69, badge: null,
    emoji: "🍋"
  },
  {
    id: 20, category: "Beverages", isVeg: true,
    name: "Thick Mango Shake",
    desc: "Real Alphonso mango, full-cream milk, no added sugar",
    price: 139, badge: "Seasonal",
    emoji: "🥭"
  },
  {
    id: 21, category: "Beverages", isVeg: true,
    name: "Oreo Milkshake",
    desc: "Blended Oreo, vanilla ice cream, whipped cream",
    price: 159, badge: null,
    emoji: "🍦"
  },

  // DESSERTS
  {
    id: 22, category: "Desserts", isVeg: true,
    name: "Molten Choco Lava",
    desc: "Warm chocolate cake, gooey centre, vanilla ice cream",
    price: 169, badge: "Must Try",
    emoji: "🍫"
  },
  {
    id: 23, category: "Desserts", isVeg: true,
    name: "NY Cheesecake Slice",
    desc: "Classic New York style, berry compote, graham cracker base",
    price: 149, badge: null,
    emoji: "🍰"
  },
  {
    id: 24, category: "Desserts", isVeg: true,
    name: "Churros (5pc)",
    desc: "Crispy cinnamon churros, chocolate dipping sauce",
    price: 129, badge: null,
    emoji: "🥐"
  },

  // COMBOS
  {
    id: 25, category: "Combos", isVeg: false,
    name: "Marcos Meal Deal",
    desc: "Smash Burger + Loaded Fries + Cola (L) — save ₹80",
    price: 449, badge: "Best Value",
    emoji: "🎯"
  },
  {
    id: 26, category: "Combos", isVeg: false,
    name: "Family Feast Box",
    desc: "8pc Chicken + 2 Sides + 4 Beverages — feeds 4",
    price: 999, badge: "Family Pack",
    emoji: "👨‍👩‍👧‍👦"
  },
  {
    id: 27, category: "Combos", isVeg: true,
    name: "Veg Fiesta Combo",
    desc: "Veg Burger + Onion Rings + Lime Soda — save ₹60",
    price: 349, badge: "Veg Special",
    emoji: "🌿"
  },
];
