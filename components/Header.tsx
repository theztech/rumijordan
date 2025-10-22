"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { scrollToSection } from "@/lib/utils";
import { ExternalLink, MenuIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Border } from "./Border";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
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
        <SheetContent className="h-full max-sm:w-[90%] dotted-bg">
          <SheetHeader>
            <SheetTitle className="flex justify-center w-full">
              <Image
                className="dark:invert"
                src="/logo-rumi.svg"
                alt="Rumi - رومي"
                width={140}
                height={38}
                priority
              />
            </SheetTitle>
          </SheetHeader>

          <nav
            className="flex flex-col gap-4 w-full mt-8 h-full "
            id="mobile-nav"
          >
            {menu.map((item) => (
              <Link
                key={item.label}
                className="hover:text-rumi-500 w-full text-center py-2 bg-rumi-50 dark:bg-gray-900 hover:bg-gray-800 hover:bg-rumi-100"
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
            <Border className="dark:invert" />
            <div className="grid grid-cols-1 sm:grid-cols-2 mt-4 items-center gap-4 justify-center">
              <div className="">
                <h3 className="font-bold text-sm max-sm:text-center">
                  {" "}
                  Follow us
                </h3>
                <div className="flex gap-4 mt-2 max-sm::items-center max-sm:justify-center">
                  <Link
                    href="https://www.rumijordan.com/website/social/facebook"
                    target="_blank"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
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
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                    >
                      <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path>
                    </svg>
                  </Link>
                </div>
              </div>
              <Link className=" w-full" href="https://jaha.co/" target="_blank">
                <Button className="rounded-full w-full flex items-center">
                  To Jahangir
                  <ExternalLink />
                </Button>
              </Link>
            </div>
            <SheetClose>
              <Button variant="outline" className="rounded-full hidden">
                <X />
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </header>
  );
};
