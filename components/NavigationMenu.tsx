"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import clsx from "clsx";

// TODO: Implement menu items for the main menu
const menuItems = [
  {
    label: "Our Story",
    href: "/#about",
  },
  {
    label: "Our Menu",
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

const NavigationMenu = () => {
  const pathname = usePathname();

  return (
    <nav
      id="main-menu"
      className="items-center justify-center gap-8 text-gray-900 dark:text-rumi-50 hidden md:flex text-sm"
    >
      {menuItems.map((item, index) => {
        const _isActive = pathname === item.href;
        return (
          <Link
            key={index}
            className={clsx(
              "hover:text-rumi-500",
              _isActive && "text-rumi-800 font-bold dark:text-white",
            )}
            href={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

const NavigationMobile = () => {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-4 w-full mt-8 h-full " id="mobile-nav">
      {menuItems.map((item) => {
        const _isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            className={clsx(
              "hover:text-rumi-500 w-full text-center py-2 bg-rumi-50 dark:bg-gray-900 dark:hover:bg-gray-800 hover:bg-rumi-100",
              _isActive && "font-bold dark:bg-rumi-500 bg-rumi-200",
            )}
            href={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

export const Navigation = {
  Menu: NavigationMenu,
  Mobile: NavigationMobile,
};
