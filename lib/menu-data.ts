type MenuItem = { name: string; price: string; description?: string };
type MenuSection = {
  label: string;
  icon?: React.FC;
  illustration?: string | StaticImport;
  illustrationPos?: "start" | "end";
  items: MenuItem[];
};
import { Coffee, CupSoda, IceCreamBowl } from "lucide-react";
import SVGCoffee from "../public/svg-coffee.svg";
import SVGDesserts from "../public/svg-desserts.svg";
import SVGTea from "../public/svg-tea.svg";

import { SVGCup } from "@/components/SVGCup";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

export const rumiMenu: MenuSection[] = [
  {
    label: "Coffee & Comforts",
    icon: Coffee,
    illustration: SVGCoffee,
    items: [
      {
        name: "Espresso",
        price: "2.00",
        description:
          "Rich and intense single shot of pure coffee essence, brewed the Italian way.",
      },
      {
        name: "Doppio",
        price: "2.50",
        description:
          "A double shot of espresso — deeper, stronger, and made for true coffee lovers.",
      },
      {
        name: "Lungo",
        price: "2.25",
        description:
          "A longer espresso with more water, offering a milder strength yet full aroma.",
      },
      {
        name: "Macchiato",
        price: "2.25",
        description:
          "Espresso marked with a touch of velvety milk foam — bold with a hint of softness.",
      },
      {
        name: "Cappuccino",
        price: "2.75",
        description:
          "Classic harmony of espresso, steamed milk, and smooth foam — perfectly balanced.",
      },
      {
        name: "Caffè Latté",
        price: "3.00",
        description:
          "Smooth and comforting — a shot of espresso blended with creamy steamed milk.",
      },
      {
        name: "Mocha",
        price: "3.75",
        description:
          "Espresso meets rich chocolate and steamed milk — indulgent and full-bodied.",
      },
      {
        name: "Americano",
        price: "2.75",
        description:
          "Espresso softened with hot water for a clean, smooth taste and lighter body.",
      },
      {
        name: "Arabic Coffee",
        price: "3.00",
        description:
          "Traditional Middle Eastern brew with aromatic cardamom and authentic flavor.",
      },
      {
        name: "Filter Coffee",
        price: "3.00",
        description:
          "Slowly brewed and delicately balanced — clean, aromatic, and easy to sip.",
      },
      {
        name: "Hot Chocolate",
        price: "3.50",
        description:
          "Rich 73% cocoa — thick, smooth, and deeply comforting for chocolate lovers.",
      },
      {
        name: "Turmeric Latté",
        price: "3.75",
        description:
          "Golden milk infused with turmeric and spices — warm, earthy, and soothing.",
      },
    ],
  },
  {
    label: "Tea",
    icon: SVGCup,
    illustration: SVGTea,
    items: [
      {
        name: "Black Tea",
        price: "3.25",
        description:
          "Sage, Mint, or Cinnamon — a bold and familiar comfort cup.",
      },
      {
        name: "Green Tea",
        price: "3.25",
        description:
          "Clean and light with gentle earthy tones — refreshing any time of day.",
      },
      {
        name: "Iraqi Tea",
        price: "3.25",
        description:
          "Strongly brewed black tea — traditional, aromatic, and deep in flavor.",
      },
      {
        name: "Bahraini Tea",
        price: "3.25",
        description:
          "Spiced milk tea with a hint of cardamom and saffron — sweet and fragrant.",
      },
      {
        name: "Iranian Tea",
        price: "3.25",
        description:
          "Elegant blend with rosewater notes — floral and soothing with each sip.",
      },
      {
        name: "Yemeni Tea",
        price: "3.50",
        description:
          "Black tea infused with cardamom and cloves — aromatic and full-bodied.",
      },
      {
        name: "Moroccan Tea",
        price: "3.25",
        description:
          "Green tea with fresh mint — refreshing, aromatic, and perfectly balanced.",
      },
      {
        name: "Rooibos Tea",
        price: "3.25",
        description:
          "Naturally caffeine-free, smooth, and nutty with subtle sweetness.",
      },
      {
        name: "Herbal",
        price: "2.75",
        description:
          "A calming blend of Anise, Chamomile, Mint, and Sage — light and relaxing.",
      },
      {
        name: "Yellow Daze",
        price: "3.25",
        description:
          "Lemongrass, Chamomile, Anise, and Dried Rose — a bright, soothing infusion.",
      },
      {
        name: "Purple Petals",
        price: "3.25",
        description:
          "Lemongrass, Lavender, Borage, Dried Rose, and Violet — fragrant and floral.",
      },
      {
        name: "Julnar",
        price: "3.25",
        description:
          "Pomegranate Flower, Dried Rose, Lavender, and Hibiscus — vibrant and tart.",
      },
    ],
  },
  {
    label: "Cold Drinks",
    icon: CupSoda,
    items: [
      { name: "Iced Latté", price: "3.75" },
      { name: "Espresso Freddo", price: "3.25" },
      { name: "Cold Brew Coffee", price: "3.50" },
      { name: "Almond with Date & Milk", price: "3.75" },
      { name: "Orange Juice", price: "3.50" },
      { name: "Carrot Juice", price: "3.50" },
      { name: "Beetroot Carrot Juice", price: "3.75" },
      { name: "Orange Carrot Juice", price: "3.75" },
      { name: "Green Apple Juice", price: "3.75" },
      { name: "Lemon Juice", price: "3.75" },
      { name: "Lumi Ice Tea", price: "3.00" },
      { name: "Citrus Ice Tea", price: "3.25" },
      { name: "Saffron Ice Tea", price: "3.25" },
      { name: "Hibiscus Ice Tea", price: "3.00" },
      { name: "Watermelon Juice", price: "3.50" },
      { name: "Sparkling Water", price: "1.75" },
      { name: "Still Water", price: "0.75" },
    ],
  },
  {
    label: "Desserts",
    icon: IceCreamBowl,
    illustration: SVGDesserts,
    illustrationPos: "end",
    items: [
      { name: "Tiramisu", price: "3.50" },
      { name: "Affogato", price: "3.25" },
      { name: "Banana Bread", price: "3.50" },
      { name: "Chocolate Brownie", price: "2.25" },
      { name: "Chocolate Brownie with Ice Cream", price: "3.50" },
      { name: "Orange Cake", price: "2.75" },
      { name: "Rose Cake with Saffron", price: "2.75" },
      { name: "Cardamom Cake", price: "2.50" },
      { name: "Apple Cake", price: "3.25" },
      { name: "Lemon Cake", price: "3.25" },
      { name: "Fig Cake", price: "2.75" },
      { name: "Carrot Cake", price: "2.75" },
      { name: "Tahini Cake", price: "3.00" },
      { name: "Vanilla Cake", price: "2.50" },
      { name: "Date Cake", price: "3.25" },
      { name: "Chocolate Beetroot Cake", price: "3.50" },
    ],
  },
];
