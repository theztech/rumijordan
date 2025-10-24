"use client";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { scrollToSection } from "@/lib/utils";
import { ExternalLink, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Border } from "./Border";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import Footer from "./Footer";
import { SocialMedia } from "./SocialMedia";
// TODO: Implement menu items for the main menu
const menu = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Our Story",
    href: "TODO",
  },
  {
    label: "Contact Us",
    href: "#contact",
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
        <nav
          id="main-menu"
          className="items-center justify-center  gap-8 text-gray-900 dark:text-rumi-50 hidden md:flex"
        >
          <Link
            className="hover:text-rumi-500"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            The Story
          </Link>
          <Link className="hover:text-rumi-500" href="/menu">
            The Menu
          </Link>
          <Link className="hover:text-rumi-500" href="#">
            Contact Us
          </Link>
        </nav>
        <div className="flex items-center space-x-4 text-gray-600 dark:text-rumi-50">
          <ThemeToggle />
          <Link
            className="hidden md:flex"
            href="https://jaha.co/"
            target="_blank"
          >
            <Button className="rounded-full w-full flex items-center">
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

            <nav
              className="flex flex-col gap-4 w-full mt-8 h-full "
              id="mobile-nav"
            >
              {menu.map((item) => (
                <Link
                  key={item.label}
                  className="hover:text-rumi-500 w-full text-center py-2 bg-rumi-50 dark:bg-gray-900 dark:hover:bg-gray-800 hover:bg-rumi-100"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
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
                <SocialMedia />
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </header>
    </div>
  );
};
