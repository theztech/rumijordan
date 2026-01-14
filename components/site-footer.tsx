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
        <div className="mt-4 h-px w-16 bg-primary-200/70 dark:bg-primary-100/40" />
        <a
          href="https://jaha.co/"
          target="_blank"
          rel="noopener external"
          className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.35em] text-primary-700 underline-offset-4 hover:underline dark:text-primary-50"
        >
          A Jahangir brand
        </a>
      </div>
      <Border className="dark:invert" />
      <div className="container-inner py-4 text-center text-sm  text-primary-500 dark:text-primary-50">
        <Link href="/">Rumi</Link> ©{new Date().getFullYear()}. All rights
        reserved.
      </div>
    </footer>
  );
}
