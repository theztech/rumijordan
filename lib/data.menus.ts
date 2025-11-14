type MenuItem = {
  name: string;
  price: string;
  description?: string;
  badge?: "NEW" | "ADD-ON";
  isSmaller?: boolean;
};
export type MenuSection = {
  label: string;
  illustration?: string;
  illustrationPos?: "start" | "end";
  items: MenuItem[];
};

export type MenuTab = {
  value: string;
  label: string;
  sectionLabel: string;
};

/* ---------------- RUMI (Coffee / Tea / Cold Drinks / Desserts) ---------------- */

export const RUMI_MENU_SECTIONS: MenuSection[] = [
  {
    label: "Coffee & More",
    illustration: "/images/illustrations/svg-coffee.svg",
    items: [
      // Espresso bar
      { name: "Espresso", price: "2.00 JD" },
      { name: "Doppio", price: "2.50 JD" },
      { name: "Lungo", price: "2.25 JD" },
      { name: "Macchiato", price: "2.25 JD" },
      { name: "Cappuccino", price: "2.75 JD" },
      { name: "Caffè Latté", price: "3.00 JD" },
      { name: "Mocha", price: "3.75 JD" },
      { name: "Americano", price: "2.75 JD" },
      { name: "Arabic Coffee", price: "3.00 JD" },
      { name: "V60 Coffee", price: "3.00 JD" },

      // Other hot drinks on the coffee side
      {
        name: "Hot Chocolate 73% Cocoa",
        price: "3.50 JD",
      },
      {
        name: "Hot Chocolate 78% Cocoa",
        description: "Saffron, Turmeric, Ginger",
        price: "3.75 JD",
      },
      {
        name: "Turmeric Latté",
        price: "3.75 JD",
      },
      {
        name: "Chai Karak",
        price: "3.50 JD",
      },
      {
        name: "Fresh Ginger",
        price: "2.75 JD",
      },
      {
        name: "Cinnamon",
        price: "2.75 JD",
      },
      {
        name: "Flavors",
        description: "Caramel, Hazelnut, Vanilla",
        price: "+0.75 JD",
        badge: "ADD-ON",
        isSmaller: true,
      },
      {
        name: "Milk Choice",
        description: "Almond, Oat, Lactose Free, Skimmed",
        price: "+0.75 JD",
        badge: "ADD-ON",
        isSmaller: true,
      },
      {
        name: "Espresso Shot",
        price: "+0.75 JD",
        badge: "ADD-ON",
        isSmaller: true,
      },
      {
        name: "Honey",
        price: "+0.75 JD",
        badge: "ADD-ON",
        isSmaller: true,
      },
    ],
  },

  {
    label: "Tea",
    illustration: "/images/illustrations/svg-tea.svg",
    items: [
      // House teas
      {
        name: "Khader Black Tea",
        price: "3.25 JD",
      },
      {
        name: "Black Tea",
        price: "3.25 JD",
        description: "Sage, Mint, Cinnamon",
      },
      {
        name: "Green Tea",
        price: "3.25 JD",
      },
      {
        name: "Iraqi Tea",
        price: "3.25 JD",
      },

      // Regional + specialty teas
      {
        name: "Bahraini Tea",
        price: "3.25 JD",
      },
      {
        name: "Iranian Tea",
        price: "3.25 JD",
      },
      {
        name: "Yemeni Tea",
        price: "3.50 JD",
      },
      {
        name: "Moroccan Tea",
        price: "3.25 JD",
      },
      {
        name: "Rooibos Tea",
        price: "3.25 JD",
      },
      {
        name: "Herbal",
        price: "2.75 JD",
        description: "Anise, Chamomile, Mint, Sage",
      },
      {
        name: "Yellow Daze",
        price: "3.25 JD",
        description: "Lemongrass, Chamomile, Anise, Dried Rose",
      },
      {
        name: "Purple Petals",
        price: "3.25 JD",
        description: "Lemongrass, Lavender, Borage, Dried Rose Violet flower",
      },
      {
        name: "Julnar",
        price: "3.25 JD",
        description: "Pomegranate flower, Dried Rose, Lavender, Hibiscus",
      },
    ],
  },

  {
    label: "Cold Drinks",
    illustration: "/images/illustrations/svg-cold-drink.svg",
    items: [
      // Coffee-based iced
      {
        name: "Iced Latté",
        price: "3.75 JD",
      },
      {
        name: "Espresso Freddo",
        price: "3.25 JD",
      },
      {
        name: "Almond with Date & Milk",
        price: "3.75 JD",
      },

      // Juices
      {
        name: "Orange Carrot Juice",
        price: "3.75 JD",
      },
      {
        name: "Beetroot Carrot Juice",
        price: "3.75 JD",
      },
      {
        name: "Carrot Juice",
        price: "3.50 JD",
      },
      {
        name: "Green Apple Juice",
        price: "3.75 JD",
      },
      {
        name: "Orange Juice",
        price: "3.50 JD",
      },
      {
        name: "Apple Cinnamon Ice Tea",
        price: "3.25 JD",
      },

      // Waters
      {
        name: "Sparkling Water",
        price: "1.75 JD",
      },
      {
        name: "Still Water",
        price: "0.75 JD",
      },
    ],
  },

  {
    label: "Desserts",
    illustration: "/images/illustrations/svg-desserts.svg",
    items: [
      { name: "Tiramisu", price: "3.50 JD" },
      { name: "Affogato", price: "3.25 JD" },
      { name: "Banana Bread", price: "3.50 JD" },
      { name: "Chocolate Brownie", price: "2.25 JD" },
      { name: "Brownies with Ice Cream", price: "3.50 JD" },
      { name: "Orange Cake", price: "2.75 JD" },
      { name: "Rose Cake with Saffron", price: "2.75 JD" },
      { name: "Cardamom Cake", price: "2.50 JD" },
      { name: "Lemon Cake", price: "3.25 JD" },
      { name: "Fig Cake", price: "2.75 JD" },
      { name: "Carrot Cake", price: "2.75 JD" },
      { name: "Apple Cake", price: "3.25 JD" },
      { name: "Rumi Baked Cheesecak", price: "3.75 JD" },

      { name: "Tahini Cake", price: "3.00 JD" },
      { name: "Vanilla Cake", price: "2.50 JD" },
      { name: "Date Cake", price: "3.25 JD" },
      { name: "Chocolate Beetroot Cake", price: "3.50 JD" },
      { name: "Lazy Cake", price: "2.75 JD" },
      { name: "Aish as-Saraya", price: "3.00 JD" },
      { name: "Chocoflan Cake", price: "3.25 JD" },
      { name: "Tahini and Halva Brownies", price: "3.25 JD" },
      { name: "Crème Brûlée", price: "3.75 JD" },
      { name: "Karawya", price: "3.00 JD" },
      { name: "Quince", price: "3.00 JD" },
      { name: "Sage Cake", price: "2.50 JD" },
    ],
  },
];

/* ---------------- RUMI DELI (Platters / Bowls / Sandwiches / Manakeesh / Bread) ---------------- */

export const DELI_MENU_SECTIONS: MenuSection[] = [
  {
    label: "Platters & Bowls",
    illustration: "/images/illustrations/illustration-platters-bowls.svg",
    illustrationPos: "end",
    items: [
      {
        name: "Makdous, Labneh & Local Cheese Platter",
        price: "5.75 JD",
        description:
          "Makdous, labneh, and local white cheese. Served with cherry tomatoes, cucumber, black olives, and Kemaj bread.",
      },
      {
        name: "Zeit & Zaatar Platter",
        price: "5.50 JD",
        description:
          "Olive oil and zaatar, labneh balls, feta cheese, and makdous. Served with olives, cucumber, tomato, arugula, and Kemaj bread.",
      },
      {
        name: "Debes & Tahini Platter",
        price: "4.75 JD",
        description:
          "Date molasses with tahini sauce and halva. Served with mini baguettes.",
      },
      {
        name: "Granola Bowl",
        price: "5.50 JD",
        description:
          "Baked oats sweetened with honey, blended with almonds, pecans, pumpkin seeds, sunflower seeds, and walnuts.",
      },
      {
        name: "Muesli Bowl",
        price: "4.50 JD",
        description:
          "Oats with dates, dried fruits, seeds, nuts, and a touch of ground cinnamon. Served with banana or apple slices.",
      },
    ],
  },

  {
    label: "Sandwiches",
    illustration: "/images/illustrations/illustration-sandwich.svg",
    items: [
      // Sandwiches
      {
        name: "Turkey Sandwich",
        price: "5.25 JD",
        description:
          "Ciabatta bread filled with sliced turkey breast, emmental cheese, tomato, kale leaves, and mayo–mustard sauce. Served with olives, sun-dried tomatoes, and pickled cucumber.",
      },
      {
        name: "Caprese Sandwich",
        price: "6.50 JD",
        description:
          "Focaccia bread with Bufala mozzarella, sun-dried tomatoes, rocca leaves, and pesto sauce. Served with a side salad.",
      },
      {
        name: "Mixed Cheese Sandwich",
        price: "5.75 JD",
        description:
          "Toasted bread with mozzarella, emmental, and cheddar cheese, rocca leaves, tomato, and black olive paste. Served with cucumber, rocca, and black olives.",
      },
      {
        name: "Salmon Sandwich",
        price: "6.50 JD",
        description:
          "Baguette bread with smoked salmon, avocado, rocca leaves, lemon slices, and capers. Served with a side salad.",
      },
      {
        name: "Roast Beef Sandwich",
        price: "6.00 JD",
        description:
          "Focaccia bread filled with roast beef slices, tomato, rocca leaves, and honey mustard sauce. Served with a side salad.",
      },
      {
        name: "Honeycomb Buns",
        price: "4.50 JD",
        description: "Ask about today's stuffing.",
      },
    ],
  },

  {
    label: "Manakeesh",
    illustration: "/images/illustrations/illustration-manakeesh.svg",
    items: [
      // Manakeesh
      {
        name: "Zaatar",
        price: "1.25 JD",
        description: "Zaatar and olive oil.",
      },
      {
        name: "Eggs and Cheese",
        price: "2.25 JD",
        description: "Eggs, local white cheese, and butter.",
      },
      {
        name: "Omelette",
        price: "2.50 JD",
        description:
          "Eggs with finely chopped vegetables: sweet peppers, tomatoes, red onion, mushrooms, parsley, and cheddar cheese.",
      },
      {
        name: "Eggs and Sujuk",
        price: "3.50 JD",
        description: "Eggs, sujuk, parsley, and red onion.",
      },
      {
        name: "Eggs with Spinach and Cheese",
        price: "2.50 JD",
        description: "Eggs, local white cheese, and spinach.",
      },
      {
        name: "Local White Cheese with Zaatar Leaves",
        price: "2.25 JD",
        description: "Local white cheese, fresh thyme leaves, and black seeds.",
      },
      {
        name: "Mixed Cheese",
        price: "2.25 JD",
        description: "Emmental, mozzarella, and cheddar cheese.",
      },
      {
        name: "Spinach with Feta Cheese",
        price: "2.00 JD",
        description: "Spinach, feta cheese, lemon juice, olive oil, and sumac.",
      },
      {
        name: "Turkey with Cheese",
        price: "3.50 JD",
        description: "Turkey slices, emmental, and mozzarella cheese.",
      },
      {
        name: "Sujuk with Cheese",
        price: "3.50 JD",
        description: "Sujuk, emmental, and mozzarella cheese.",
      },
      {
        name: "Circassian Cheese with Date",
        price: "2.50 JD",
        description: "Circassian cheese, dates, walnuts, and date molasses.",
      },
      {
        name: "Zaatar Mutabbaq",
        price: "3.00 JD",
        description:
          "Thin layered dough folded and stuffed with thyme leaves (zaatar baladi), onion, and extra virgin olive oil.",
      },
    ],
  },

  {
    label: "Freshly Baked Bread",
    illustration: "/images/illustrations/illustration-fresh.svg",
    items: [
      { name: "Ciabatta", price: "2.25 JD" },
      { name: "Ciabattini", price: "0.75 JD" },
      {
        name: "Kemaj (5 loaves)",
        description: "100% whole wheat",
        price: "2.00 JD",
      },
      { name: "Sourdough Loaf", price: "3.00 JD" },
      { name: "Baguette", price: "1.25 JD" },
      { name: "Toast", price: "1.50 JD" },
    ],
  },
];

export const RUMI_MENU_TABS: MenuTab[] = [
  { value: "coffee", label: "Coffee & More", sectionLabel: "Coffee & More" },
  { value: "tea", label: "Tea", sectionLabel: "Tea" },
  { value: "cold-drinks", label: "Cold Drinks", sectionLabel: "Cold Drinks" },
  { value: "desserts", label: "Desserts", sectionLabel: "Desserts" },
] as const;

const WITH_DELI_PREFIX_DELI_MENU_TABS: MenuTab[] = [
  {
    value: "deli-platters-bowls",
    label: "DELI · Platters & Bowls",
    sectionLabel: "Platters & Bowls",
  },
  {
    value: "deli-sandwiches",
    label: "DELI · Sandwiches",
    sectionLabel: "Sandwiches",
  },
  {
    value: "deli-manakeesh",
    label: "DELI ·  Manakeesh",
    sectionLabel: "Manakeesh",
  },
  {
    value: "deli-freshly-baked-bread",
    label: "DELI · Freshly Baked Bread",
    sectionLabel: "Freshly Baked Bread",
  },
];

export const DELI_MENU_TABS: MenuTab[] = [
  {
    value: "deli-platters-bowls",
    label: "Platters & Bowls",
    sectionLabel: "Platters & Bowls",
  },
  {
    value: "deli-sandwiches",
    label: "Sandwiches",
    sectionLabel: "Sandwiches",
  },
  {
    value: "deli-manakeesh",
    label: " Manakeesh",
    sectionLabel: "Manakeesh",
  },
  {
    value: "deli-freshly-baked-bread",
    label: "Freshly Baked Bread",
    sectionLabel: "Freshly Baked Bread",
  },
] as const;

export const ALL_MENU_SECTIONS: MenuSection[] = [
  ...RUMI_MENU_SECTIONS,
  ...DELI_MENU_SECTIONS,
];

export const ALL_MENU_TABS: MenuTab[] = [
  ...RUMI_MENU_TABS,
  ...WITH_DELI_PREFIX_DELI_MENU_TABS,
];
