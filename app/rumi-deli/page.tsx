import { getRemoteMenu } from "@/lib/get-menu";
import { Metadata } from "next";
import SectionRumiDeliHero from "./_components/section-deli-hero";
import SectionOurDeliStory from "./_components/section-deli-story";
import TheDeliMenu from "./_components/section-the-menu-deli";
import { BreadcrumbJsonLd } from "@/components/schema/breadcrumb";
import { DeliMenuJsonLd } from "@/components/schema/deli-menu";

export const metadata: Metadata = {
  title: {
    absolute: "Rumi Deli | Sourdough Bread, Manaqeesh & Sandwiches in Amman",
  },
  description:
    "Rumi Deli in Jabal Al-Lweibdeh, Amman offers freshly baked bread, including Sourdough Loaf, alongside manaqeesh, platters and sandwiches. Explore the current deli menu.",
  keywords: [
    "Rumi Deli",
    "Rumi Cafe",
    "Deli Amman",
    "Jabal Al Lweibdeh",
    "platters Amman",
    "sandwiches Amman",
    "manakeesh Amman",
    "fresh bread Amman",
    "artisan bread Amman",
  ],
  alternates: {
    canonical: `/rumi-deli`,
  },
  openGraph: {
    title: "Rumi Deli | Bread, Sourdough Manaqeesh & Sandwiches in Amman",
    description:
      "Rumi Deli in Jabal Al-Lweibdeh, Amman makes breads, sourdough manaqeesh, platters and sandwiches. Explore the current deli menu.",
    url: `/rumi-deli`,
    siteName: "Rumi Deli",
    type: "website",
    // OG image inherited from root layout
  },
  twitter: {
    card: "summary_large_image",
    title: "Rumi Deli | Bread, Sourdough Manaqeesh & Sandwiches in Amman",
    description:
      "Rumi Deli in Jabal Al-Lweibdeh, Amman makes breads, sourdough manaqeesh, platters and sandwiches.",
    // inherits image
  },
};

export default async function RumiDeliHome() {
  const { sections, available } = await getRemoteMenu(
    process.env.DELI_SHEET_CSV_URL,
    "DELI_SHEET_CSV_URL",
  );

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Rumi Deli", href: "/rumi-deli" },
        ]}
      />
      {available && <DeliMenuJsonLd sections={sections} />}
      <SectionRumiDeliHero />
      <SectionOurDeliStory />
      <TheDeliMenu menuSections={sections} menuUnavailable={!available} />
    </>
  );
}
