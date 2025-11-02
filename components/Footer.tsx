"use client";
import Image from "next/image";
import Link from "next/link";
import { Border } from "./Border";
import { SocialMedia } from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-linear-to-b  from-(--color-rumi-50) to-[#FFFFFF] text-gray-800 dark:bg-none dark:text-rumi-50">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center">
        <div className="flex items-center space-x-3 mb-6">
          <Link href="/">
            <Image
              className="dark:hidden"
              src="/logo-rumi.svg"
              alt="RUMI'S LOGO"
              width={180}
              height={38}
              priority
            />

            <Image
              className="hidden dark:block"
              src="/logo-rumi-dark.svg"
              alt="RUMI'S Dark Logo"
              width={180}
              height={38}
              priority
            />
          </Link>
        </div>
        <p className="text-center max-w-xl text-sm font-normal leading-relaxed ">
          More than a café: Rumi is a daily ritual shared by a city. Born in
          Jabal Al Lweibdeh and growing through Rumi Deli, we continue to serve
          spaces where people pause, taste, and connect over the simple beauty
          of good coffee and conversation.
        </p>
        <SocialMedia />
      </div>
      <Border className="dark:invert" />
      <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm  text-rumi-500 dark:text-rumi-50">
        <Link href="/">Rumi</Link> ©{new Date().getFullYear()}. All rights
        reserved.
      </div>
    </footer>
  );
}
