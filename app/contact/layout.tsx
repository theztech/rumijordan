import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to Rumi Café in Jabal Al Lweibdeh, Amman. Find our location, working hours, and ways to connect with our team",
  openGraph: {
    title: "Contact Page - Rumi Café",
    description:
      "We’re always happy to hear from you. View our location, opening hours, and contact details.",
    images: [
      {
        url: "/og-rumi.png",
        width: 1200,
        height: 617,
        alt: "Rumi Café in Jabal Al Lweibdeh, Amman",
      },
    ],
  },
};

export default function ContactPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
