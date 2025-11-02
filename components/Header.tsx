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
import { useEffect, useState } from "react";
import { Border } from "./Border";
import { Navigation } from "./NavigationMenu";
import { SocialMedia } from "./SocialMedia";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // TODO: Make this better (data-type=navItem) maybe
    function onClick(event: MouseEvent) {
      const link = (event.target as HTMLElement)?.closest("a");
      if (!link) return;

      // Ignore links that open in new tab
      if (link.target === "_blank") return;

      // Ignore links with download attribute
      if (link.hasAttribute("download")) return;

      // Close for all normal navigation or hash links
      setIsOpen(false);
    }

    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-999 bg-background/80 border-b backdrop-blur">
      <header className="max-w-7xl flex items-center justify-between px-6 py-3 md:py-4 mx-auto w-full">
        <Navigation.Menu />

        <div className="flex items-center space-x-4 text-gray-600 dark:text-rumi-50">
          <Link className="hidden md:flex" href="/menu">
            <Button className="rounded-full w-full flex items-center font-extrabold">
              Explore Our Menu
            </Button>
          </Link>
          <Link
            className="hidden md:flex"
            href="https://jaha.co/"
            target="_blank"
          >
            <Button
              variant={"outline"}
              className="rounded-full w-full flex items-center max-lg:hidden"
            >
              To Jahangir
              <ExternalLink />
            </Button>
          </Link>
          <ThemeToggle />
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
          <SheetContent className="h-full max-sm:w-[75%] dotted-bg z-9999">
            <SheetHeader>
              <SheetTitle className="flex justify-center w-full">
                Menu
              </SheetTitle>
            </SheetHeader>

            <Navigation.Mobile />

            <div className="text-center flex justify-center space-x-4 my-8">
              <Link className="flex" href="/menu">
                <Button className="rounded-full mx-auto flex items-center">
                  Explore Our Menu
                </Button>
              </Link>
              <ThemeToggle />
            </div>
            <SheetFooter>
              <Border />
              <div className="flex items-center space-x-3 mb-6 justify-center mt-4 flex-col">
                <Image
                  className="dark:hidden"
                  src="/logo-rumi.svg"
                  alt="RUMI'S logo"
                  width={140}
                  height={38}
                  priority
                />

                <Image
                  className="hidden dark:block"
                  src="/logo-rumi-dark.svg"
                  alt="RUMI'S Dark logo"
                  width={140}
                  height={38}
                  priority
                />

                <p className="text-center max-w-xl text-xs font-normal leading-relaxed mt-2">
                  More than a café: Rumi is a daily ritual shared by a city.
                  Born in Jabal Al Lweibdeh and growing through Rumi Deli, we
                  continue to serve spaces where people pause, taste, and
                  connect over the simple beauty of good coffee and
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
