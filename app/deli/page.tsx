import SectionHeroDeli from "@/components/deli/SectionHero";
import { SectionDeliMenu } from "@/components/deli/SectionMenu";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rumi Deli – Honest Food, Simple Craft",
  description:
    "From hearty platters to freshly baked bread, Rumi Deli brings together simple ingredients, thoughtful design, and the warmth of everyday food done well.",
  openGraph: {
    title: "Rumi Deli – Honest Food, Simple Craft",
    description:
      "Discover Rumi Deli — a neighborhood space inspired by Rumi Café. Serving platters, sandwiches, manakeesh, and freshly baked bread made with care and heart.",
    images: [
      {
        url: "/og-rumideli.png",
        width: 1200,
        height: 630,
        alt: "Rumi Deli in Amman, Jordan",
      },
    ],
  },
};

export default function DeliPage() {
  return (
    <>
      <SectionHeroDeli />
      <SectionDeliMenu />
    </>
  );
}
