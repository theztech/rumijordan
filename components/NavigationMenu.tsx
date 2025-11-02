"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import clsx from "clsx";
import Image from "next/image";

// TODO: Implement menu items for the main menu
const menuItems = [
  {
    label: "Our Story",
    href: "/#about",
  },
  {
    label: "Our Philosophy",
    href: "/#philosophy",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
  {
    label: "-Deli",
    href: "/deli",
  },
];

const NavigationMenu = () => {
  const pathname = usePathname();

  return (
    <div className="flex items-center">
      <Link href="/" className="md:mr-10">
        <Image
          className="dark:hidden"
          src="/logo-rumi.svg"
          alt="RUMI'S LOGO"
          width={140}
          height={38}
          priority
        />

        <Image
          className="hidden dark:block"
          src="/logo-rumi-dark.svg"
          alt="RUMI'S LOGO"
          width={140}
          height={38}
          priority
        />
      </Link>

      <nav
        id="main-menu"
        className="items-center justify-center gap-8 text-gray-900 dark:text-rumi-50 hidden md:flex text-base"
      >
        {menuItems.map((item, index) => {
          const _isActive = pathname === item.href;
          return (
            <Link
              key={index}
              className={clsx(
                "hover:text-rumi-500",
                _isActive && "text-rumi-800 font-bold dark:text-white"
              )}
              href={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

const NavigationMobile = () => {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-4 w-full mt-8 h-full" id="mobile-nav">
      {menuItems.map((item) => {
        const _isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            className={clsx(
              "hover:text-rumi-500 w-full text-center py-2 bg-rumi-50 dark:bg-gray-900 dark:hover:bg-gray-800 hover:bg-rumi-100",
              _isActive && "font-bold dark:bg-rumi-500 bg-rumi-200"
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
