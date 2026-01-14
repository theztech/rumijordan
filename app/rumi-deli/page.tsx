import { getRemoteMenu } from "@/lib/get-menu";
import { Metadata } from "next";
import SectionRumiDeliHero from "./_components/section-deli-hero";
import SectionOurDeliStory from "./_components/section-deli-story";
import TheDeliMenu from "./_components/section-the-menu-deli";
import { BreadcrumbJsonLd } from "@/components/schema/breadcrumb";

export const metadata: Metadata = {
  title: "Rumi Deli – Platters, Sandwiches, Manakeesh & More",
  description:
    "Welcome to Rumi Deli in Jabal Al-Lweibdeh. Explore our space and browse the full Rumi Deli menu — platters and bowls, fresh sandwiches, manakeesh, and daily baked bread crafted with warm local flavors.",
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
    title: "Rumi Deli – Platters, Sandwiches, Manakeesh & Fresh Bread",
    description:
      "Discover Rumi Deli in Jabal Al-Lweibdeh. Enjoy our full menu: Makdous & Labneh platters, fresh sandwiches, manakeesh, and artisanal bread baked daily.",
    url: `/rumi-deli`,
    siteName: "Rumi Deli",
    type: "website",
    // OG image inherited from root layout
  },
  twitter: {
    card: "summary_large_image",
    title: "Rumi Deli – Platters, Sandwiches, Manakeesh & Fresh Bread",
    description:
      "Explore the full Rumi Deli experience in Jabal Al-Lweibdeh — including platters, sandwiches, manakeesh, and daily baked bread.",
    // inherits image
  },
};

export default async function RumiDeliHome() {
  const { sections } = await getRemoteMenu(process.env.DELI_SHEET_CSV_URL!);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Rumi Deli", href: "/rumi-deli" },
        ]}
      />
      <SectionRumiDeliHero />
      <SectionOurDeliStory />
      <TheDeliMenu menuSections={sections} />
    </>
  );
}
