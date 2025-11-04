import { MenuSection } from "./types";

import SVGFresh from "../public/deli/illustration-fresh.svg";
import SVGmManakeesh from "../public/deli/illustration-manakeesh.svg";
import SVGPlattersBowls from "../public/deli/illustration-platters-bowls.svg";
import SVGSandwich from "../public/deli/illustration-sandwich.svg";

export const rumiDeliMenu: MenuSection[] = [
  {
    label: "Platters & Bowls",
    illustration: SVGPlattersBowls,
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
          "Olive oil and Zaatar, labneh balls, feta cheese, and makdous. Served with olives, cucumber, tomato, arugula, and Kemaj bread.",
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
          "A mix of baked oats sweetened with honey, blended with almonds, pecans, pumpkin seeds, sunflower seeds, and walnuts.",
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
    illustration: SVGSandwich,
    items: [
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
        description: "Ask about today’s stuffing.",
      },
    ],
  },
  {
    label: "Manakeesh",
    illustration: SVGmManakeesh,
    items: [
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
          "Thin layered dough folded and stuffed with thyme leaves, onion, and extra virgin olive oil.",
      },
    ],
  },
  {
    label: "Freshly Baked Bread",
    illustration: SVGFresh,
    items: [
      { name: "Ciabatta", price: "2.25 JD", description: "" },
      { name: "Ciabattini", price: "0.75 JD", description: "" },
      {
        name: "Kemaj (5 loaves)",
        price: "2.00 JD",
        description: "100% whole wheat.",
      },
      { name: "Sourdough Loaf", price: "3.00 JD", description: "" },
      { name: "Baguette", price: "1.25 JD", description: "" },
      { name: "Toast", price: "1.50 JD", description: "" },
    ],
  },
];
