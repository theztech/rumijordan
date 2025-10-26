import type { Metadata } from "next";
import "../globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to Rumi Café in Jabal Al Lweibdeh, Amman. Find our location, working hours, and ways to connect with our team",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header /> {children}
    </>
  );
}
