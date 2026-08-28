import { ThemeProvider } from "@/components/theme-provider";
import { LocalBusinessJsonLd } from "@/components/schema/local-business";
import type { Metadata } from "next";
import { Berkshire_Swash } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const rumiFont = localFont({
  src: [
    {
      path: "./font/Rumi-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./font/Rumi-Bold.otf",
      weight: "800",
      style: "bold",
    },
  ],
  variable: "--font-rumi",
});

const berkshire = Berkshire_Swash({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-berkshire",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "Rumi Café – A Neighborhood Café in Amman",
    template: "%s | Rumi Café",
  },
  description:
    "Rumi Café is a neighborhood space in Jabal Al Lweibdeh, Amman, serving specialty coffee, fine tea, and moments of connection since 2013.",
  keywords: [
    "Rumi Café",
    "Rumi Jordan",
    "coffee shop Amman",
    "café Jabal Al Lweibdeh",
    "specialty coffee Amman",
    "tea house Amman",
    "Amman café",
    "neighborhood café Jordan",
  ],
  openGraph: {
    title: "Rumi Café – A Neighborhood Café in Amman",
    description:
      "A café rooted in Amman's culture — serving specialty coffee, fine tea, and community since 2013.",
    url: siteUrl,
    siteName: "Rumi Café",
    locale: "en_JO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rumi Café – A Neighborhood Café in Amman",
    description:
      "A café rooted in Amman's culture — serving specialty coffee, fine tea, and community since 2013.",
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: { index: true, follow: true },
  other: {
    author: "Omar Zeidan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${rumiFont.variable} ${rumiFont.className} ${berkshire.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <LocalBusinessJsonLd />
        <Analytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `console.log("%cSite developed by Omar Zeidan", "font-weight:bold;");`,
          }}
        />
        <div
          dangerouslySetInnerHTML={{
            __html: "<!-- Developed by Omar Zeidan -->",
          }}
        />
      </body>
    </html>
  );
}
