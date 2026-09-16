import type { RumiMenuSection } from "@/lib/get-menu";
import { siteUrl } from "@/lib/site-url";

export function DeliMenuJsonLd({ sections }: { sections: RumiMenuSection[] }) {
  const deliId = `${siteUrl}/rumi-deli#deli`;
  const menuId = `${siteUrl}/rumi-deli#menu`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Bakery",
        "@id": deliId,
        name: "Rumi Deli",
        description: "Rumi Deli in Jabal Al-Lweibdeh, Amman makes breads, sourdough manaqeesh, platters and sandwiches.",
        url: `${siteUrl}/rumi-deli`,
        image: `${siteUrl}/images/deli/image-hero-deli.webp`,
        logo: `${siteUrl}/logo-rumi-deli.svg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Amman",
          addressCountry: "JO",
        },
        parentOrganization: { "@id": `${siteUrl}/#cafe` },
        hasMenu: { "@id": menuId },
      },
      {
        "@type": "Menu",
        "@id": menuId,
        name: "Rumi Deli menu",
        url: `${siteUrl}/rumi-deli#deli-menu`,
        hasMenuSection: sections.map((section) => ({
          "@type": "MenuSection",
          "@id": `${menuId}/section-${encodeURIComponent(section.id)}`,
          name: section.title,
          ...(section.desc ? { description: section.desc } : {}),
          hasMenuItem: section.items.map((item) => ({
            "@type": "MenuItem",
            "@id": `${menuId}/section-${encodeURIComponent(section.id)}/item-${encodeURIComponent(item.name)}`,
            name: item.name,
            ...(item.description ? { description: item.description } : {}),
          })),
        })),
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
