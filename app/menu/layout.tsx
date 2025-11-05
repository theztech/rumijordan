import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Discover Rumi Café’s menu in Jabal Al Lweibdeh, Amman — specialty coffee, fine tea, refreshing cold drinks, and homemade desserts crafted with care.",
  openGraph: {
    title: "Our Menu – Rumi Café",
    description:
      "Explore Rumi Café’s menu of coffee, tea, and desserts — a reflection of our craft, culture, and community in Jabal Al Lweibdeh.",
    images: [
      {
        url: "/og-menu.jpg",
        width: 1200,
        height: 630,
        alt: "Rumi Café Menu - Jabal Al Lweibdeh, Amman",
      },
    ],
  },
};

export default function MenuPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
