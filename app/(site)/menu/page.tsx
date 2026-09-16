import { Metadata } from "next";
import SectionRumiMenu from "./_components/section-rumi-menu";
import { getRemoteMenu } from "@/lib/get-menu";
import { BreadcrumbJsonLd } from "@/components/schema/breadcrumb";

export const metadata: Metadata = {
  title: "Our Menu – Rumi Café & Deli",
  description:
    "Explore the full Rumi Café and Rumi Deli menu — specialty coffees, fine teas, cold drinks, desserts, platters, sandwiches, manakeesh, and freshly baked bread. Crafted in Jabal Al-Lweibdeh since 2013.",
  keywords: [
    "Rumi Café menu",
    "coffee menu Amman",
    "specialty coffee Jabal Al Lweibdeh",
    "tea menu Amman",
    "café menu Jordan",
    "Rumi Deli menu",
    "desserts Amman",
  ],
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "Our Menu – Rumi Café & Deli",
    description:
      "Discover the Rumi Café and Rumi Deli menu: handcrafted coffee, regional teas, cakes, seasonal cold drinks, platters, sandwiches, manakeesh, and daily baked bread. Rooted in Jabal Al-Lweibdeh and made with care.",
    type: "website",
  },
};

export default async function RumiMenuPage() {
  const { sections, available: cafeAvailable } = await getRemoteMenu(
    process.env.SHEET_CSV_URL,
    "SHEET_CSV_URL",
  );
  const { sections: deliSections, available: deliAvailable } = await getRemoteMenu(
    process.env.DELI_SHEET_CSV_URL,
    "DELI_SHEET_CSV_URL",
  );
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Menu", href: "/menu" },
        ]}
      />
      <SectionRumiMenu menuSections={[...sections, ...deliSections]} menuUnavailable={!cafeAvailable || !deliAvailable} />
    </>
  );
}
