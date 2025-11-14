import { Metadata } from "next";
import SectionRumiMenu from "./_components/section-rumi-menu";

export const metadata: Metadata = {
  title: "Our Menu – Rumi Café & Deli",
  description:
    "Explore the full Rumi Café and Rumi Deli menu — specialty coffees, fine teas, cold drinks, desserts, platters, sandwiches, manakeesh, and freshly baked bread. Crafted in Jabal Al-Lweibdeh since 2013.",
  openGraph: {
    title: "Our Menu – Rumi Café & Deli",
    description:
      "Discover the Rumi Café and Rumi Deli menu: handcrafted coffee, regional teas, cakes, seasonal cold drinks, platters, sandwiches, manakeesh, and daily baked bread. Rooted in Jabal Al-Lweibdeh and made with care.",
    type: "website",
  },
};

export default function RumiMenuPage() {
  return <SectionRumiMenu />;
}
