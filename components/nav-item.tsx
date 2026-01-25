interface NavProps extends React.ComponentPropsWithoutRef<"a"> {
  href: string;
  label: string;
  activeId: string | null;
  pathname: string;
}
import { cn } from "@/lib/utils";
import Link from "next/link";
import { forwardRef } from "react";

export const NavLink = forwardRef<HTMLAnchorElement, NavProps>(
  ({ href, label, activeId, pathname, className, ...props }, ref) => {
    const isHome = pathname === "/rumi-deli" || pathname === "/";
    const isAnchor = href.startsWith("/#") || href.startsWith("#");
    const anchorId = isAnchor ? href.replace(/^\/?#/, "") : null;

    // active if: exact route match OR (we're on home and anchor id matches observed section)
    const isActive =
      pathname === href || (isHome && isAnchor && anchorId === activeId);

    return (
      <Link
        ref={ref}
        href={href}
        className={cn(
          "relative px-5 py-2.5 rounded-lg text-base font-medium transition-all duration-300",
          "group",
          isActive
            ? "text-primary-700 dark:text-primary-300 font-semibold"
            : "text-primary-700/80 hover:text-primary-900 dark:text-primary-200/80 hover:dark:text-primary-100",
          className
        )}
        {...props}
      >
        <span className="relative z-10">{label}</span>
        {/* Active indicator */}
        {isActive && (
          <span
            className="absolute inset-0 bg-primary-100/50 dark:bg-primary-900/30 rounded-lg -z-0"
            aria-hidden="true"
          />
        )}
        {/* Hover background */}
        <span
          className={cn(
            "absolute inset-0 bg-primary-50/60 dark:bg-primary-900/20 rounded-lg -z-0",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            isActive && "opacity-0"
          )}
          aria-hidden="true"
        />
        {/* Subtle underline on hover */}
        <span
          className={cn(
            "absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-primary-600 dark:bg-primary-400 rounded-full",
            "group-hover:w-8 transition-all duration-300",
            isActive && "w-8 bg-primary-700 dark:bg-primary-300"
          )}
          aria-hidden="true"
        />
      </Link>
    );
  }
);

NavLink.displayName = "NavLink";
