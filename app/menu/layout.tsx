import type { Metadata } from "next";
import "../globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Discover Rumi Café’s menu in Jabal Al Lweibdeh, Amman — specialty coffee, fine tea, refreshing cold drinks, and homemade desserts crafted with care.",
};

export default function MenuPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
