"use client";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { scrollToSection } from "@/lib/utils";

export const Header = () => {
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
        id="menu"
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
          <Button className="rounded-full">To Jahangir</Button>
        </Link>
        <Button id="openMenu" size={"icon"} className="md:hidden">
          <MenuIcon />
        </Button>
      </div>
    </header>
  );
};
