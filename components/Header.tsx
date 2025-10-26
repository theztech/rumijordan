"use client";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ExternalLink, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Border } from "./Border";
import { Navigation } from "./NavigationMenu";
import { SocialMedia } from "./SocialMedia";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

// TODO: Implement menu items for the main menu
const menuItems = [
  {
    label: "The Story",
    href: "/#about",
  },
  {
    label: "The Menu",
    href: "/menu",
  },
  {
    label: "Our Philosophy",
    href: "/#philosophy",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-999 bg-rumi-50 border-b dark:bg-gray-800">
      <header className="max-w-7xl flex items-center justify-between px-6 py-3 md:py-4 mx-auto w-full">
        <Link href="/">
          <Image
            className="dark:invert"
            src="/logo-rumi.svg"
            alt="Rumi - رومي"
            width={140}
            height={38}
            priority
          />
        </Link>

        <Navigation.Menu />

        <div className="flex items-center space-x-4 text-gray-600 dark:text-rumi-50">
          <ThemeToggle />
          <Link
            className="hidden md:flex"
            href="https://jaha.co/"
            target="_blank"
          >
            <Button className="rounded-full w-full flex items-center max-lg:hidden">
              To Jahangir
              <ExternalLink />
            </Button>
          </Link>
          <Button
            id="openMenu"
            size={"icon"}
            className="md:hidden rounded-full"
            onClick={() => setIsOpen(true)}
          >
            <MenuIcon />
          </Button>
        </div>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetContent className="h-full max-sm:w-[90%] dotted-bg z-9999">
            <SheetHeader>
              <SheetTitle className="flex justify-center w-full">
                Menu
              </SheetTitle>
            </SheetHeader>

            <Navigation.Mobile />

            <div className="text-center">
              <ThemeToggle />
            </div>
            <SheetFooter>
              <Border />
              <div className="flex items-center space-x-3 mb-6 justify-center mt-4 flex-col">
                <Link href="/">
                  <Image
                    className="dark:invert"
                    src="/logo-rumi.svg"
                    alt="Next.js logo"
                    width={140}
                    height={38}
                    priority
                  />
                </Link>
                <p className="text-center max-w-xl text-xs font-normal leading-relaxed mt-2">
                  More than a café — Rumi is a daily ritual shared by a city.
                  Born in Jabal Al Lweibdeh and growing through Abdoun and Rumi
                  Deli, we continue to serve spaces where people pause, taste,
                  and connect over the simple beauty of good coffee and
                  conversation.
                </p>
                <SocialMedia />
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </header>
    </div>
  );
};
