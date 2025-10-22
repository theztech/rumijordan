import Image from "next/image";
import Link from "next/link";
import { Border } from "./Border";

export default function Footer() {
  return (
    <footer className="w-full bg-linear-to-b  from-(--color-rumi-50) to-[#FFFFFF] text-gray-800 dark:bg-none dark:text-rumi-50">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center">
        <div className="flex items-center space-x-3 mb-6">
          <Link href="/">
            <Image
              className="dark:invert"
              src="/logo-rumi.svg"
              alt="Next.js logo"
              width={180}
              height={38}
              priority
            />
          </Link>
        </div>
        <p className="text-center max-w-xl text-sm font-normal leading-relaxed">
          More than a café — Rumi is a daily ritual shared by a city. Born in
          Jabal Al Lweibdeh and growing through Abdoun and Rumi Deli, we
          continue to serve spaces where people pause, taste, and connect over
          the simple beauty of good coffee and conversation.
        </p>
        <div className="flex gap-4 mt-4 items-center">
          <Link
            href="https://www.rumijordan.com/website/social/facebook"
            target="_blank"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z"></path>
            </svg>
          </Link>

          <Link
            href="https://www.rumijordan.com/website/social/instagram"
            target="_blank"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path>
            </svg>
          </Link>
        </div>
      </div>
      <Border className="dark:invert" />
      <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm  text-rumi-500 dark:text-rumi-50">
        <Link href="/">Rumi</Link> ©2025. All rights reserved.
      </div>
    </footer>
  );
}
