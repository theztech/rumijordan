import { SocialLinks } from "@/components/social-links";
import { Border } from "@/components/ui/border";
import Link from "next/link";

export default function FooterDeli() {
  return (
    <footer className="relative overflow-hidden w-full border-t bg-linear-to-b  from-(--color-primary-50) to-[#FFFFFF] text-gray-800 dark:bg-none dark:text-primary-50">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center">
        <div className="flex items-center space-x-3 mb-6">
          <Link href="/rumi-deli">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-rumi-deli.svg"
              alt="Rumi Deli Logo"
              className="w-32 h-auto"
            />
          </Link>
        </div>
        <p className="text-center max-w-xl text-sm font-normal leading-relaxed ">
          Born in Jabal Al-Lweibdeh, Rumi Deli carries a neighborhood warmth —
          where bread, bowls, and small-batch jars are made with patience.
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
