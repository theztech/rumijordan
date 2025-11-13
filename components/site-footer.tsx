import Link from "next/link";
import { SocialLinks } from "./social-links";
import { Border } from "./ui/border";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden w-full border-t bg-linear-to-b  from-(--color-primary-50) to-[#FFFFFF] text-gray-800 dark:bg-none dark:text-primary-50">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center">
        <div className="flex items-center space-x-3 mb-6">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-rumi.svg"
              alt="Rumi Cafe Logo"
              className="w-32 h-auto"
            />
          </Link>
        </div>
        <p className="text-center max-w-xl text-sm font-normal leading-relaxed ">
          Rooted in Jabal Al-Lweibdeh and woven into the city’s life, Rumi is a
          place where design, light, and people have shaped a culture of taste
          and presence.
        </p>
        <SocialLinks />
      </div>
      <Border className="dark:invert" />
      <div className="container-inner py-4 text-center text-sm  text-primary-500 dark:text-primary-50">
        <Link href="/">Rumi</Link> ©{new Date().getFullYear()}. All rights
        reserved.
      </div>
    </footer>
  );
}
