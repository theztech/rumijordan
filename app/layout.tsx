import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Berkshire_Swash } from "next/font/google";
import localFont from "next/font/local";

import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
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
  openGraph: {
    title: "Rumi Café – A Neighborhood Café in Amman",
    description:
      "A café rooted in Amman’s culture — serving specialty coffee, fine tea, and community since 2013.",
    url: siteUrl,
    siteName: "Rumi Café",
    locale: "en_JO",
    type: "website",
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  robots: { index: true, follow: true },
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
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
