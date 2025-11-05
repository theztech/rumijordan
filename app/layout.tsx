import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Berkshire_Swash } from "next/font/google";
import localFont from "next/font/local";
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
  variable: "--font-rubik",
});

const berkshire = Berkshire_Swash({
  subsets: ["latin"],
  variable: "--font-berkshire",
  weight: "400", // only one weight available for this font
  display: "swap",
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
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-rumi.jpg",
        width: 1200,
        height: 630,
        alt: "Rumi Café in Jabal Al Lweibdeh, Amman",
      },
    ],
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
        className={`${rumiFont.className} ${berkshire.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <section className="dotted-bg">
            <Header />
          </section>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
