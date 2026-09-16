import { siteUrl } from "@/lib/site-url";

const cafeId = `${siteUrl}/#cafe`;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CafeOrCoffeeShop",
      "@id": cafeId,
      name: "Rumi Café",
      description: "A neighborhood café in Jabal Al-Lweibdeh, Amman, serving specialty coffee and tea since 2013.",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.png`,
      logo: `${siteUrl}/logo-rumi.svg`,
      telephone: "+96264644131",
      email: "info@rumijordan.com",
      foundingDate: "2013",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Al-Shariaah College St. 14",
        addressLocality: "Amman",
        addressCountry: "JO",
      },
      sameAs: [
        "https://www.instagram.com/rumi.amman",
        "https://www.facebook.com/rumicafejo/",
      ],
      hasMenu: `${siteUrl}/menu`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Rumi Café & Deli",
      publisher: { "@id": cafeId },
    },
  ],
};

export function LocalBusinessJsonLd() {
  return (
    <script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
