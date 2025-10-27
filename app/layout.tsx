import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Berkshire_Swash, Rubik } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const berkshire = Berkshire_Swash({
  subsets: ["latin"],
  variable: "--font-berkshire",
  weight: "400", // only one weight available for this font
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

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
    url: "https://rumijordan.vercel.app",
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
  metadataBase: new URL("https://rumijordan.vercel.app"),
  alternates: {
    canonical: "https://rumijordan.vercel.app",
  },
  robots: { index: true, follow: true },
  themeColor: "#faf6f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${rubik.className} ${berkshire.variable} antialiased`}>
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
