import Script from "next/script";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rumijordan.com";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${siteUrl}/#organization`,
  name: "Rumi Café",
  alternateName: "Rumi Jordan",
  description:
    "A neighborhood café in Jabal Al Lweibdeh, Amman, serving specialty coffee, fine tea, and moments of connection since 2013.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/opengraph-image.png`,
  telephone: "+96264614414",
  email: "info@rumijordan.com",
  foundingDate: "2013",
  priceRange: "$$",
  servesCuisine: ["Coffee", "Tea", "Middle Eastern", "Bakery", "Deli"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al-Shariaah College St. 14",
    addressLocality: "Amman",
    addressRegion: "Jabal Al Lweibdeh",
    postalCode: "11118",
    addressCountry: "JO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.9561361,
    longitude: 35.9258616,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "07:00",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "07:00",
      closes: "23:30",
      description: "Brief closure during Friday prayer time",
    },
  ],
  sameAs: [
    "https://www.instagram.com/rumi.amman",
    "https://www.facebook.com/rumicafejo/",
  ],
  hasMenu: `${siteUrl}/menu`,
  acceptsReservations: false,
  paymentAccepted: ["Cash", "Credit Card"],
  currenciesAccepted: "JOD",
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Rumi Café",
  alternateName: "Rumi Jordan",
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/logo.png`,
    width: 512,
    height: 512,
  },
  description:
    "Rumi Café is a neighborhood space in Jabal Al Lweibdeh, Amman, serving specialty coffee, fine tea, and moments of connection since 2013.",
  foundingDate: "2013",
  sameAs: [
    "https://www.instagram.com/rumi.amman",
    "https://www.facebook.com/rumicafejo/",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Rumi Café",
  description:
    "A neighborhood café in Jabal Al Lweibdeh, Amman, serving specialty coffee, fine tea, and moments of connection since 2013.",
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

export function LocalBusinessJsonLd() {
  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([
          localBusinessSchema,
          organizationSchema,
          websiteSchema,
        ]),
      }}
    />
  );
}
