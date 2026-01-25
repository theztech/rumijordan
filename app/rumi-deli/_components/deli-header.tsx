"use client";

import B2BBanner, { useB2BBannerState } from "@/components/b2b-banner";
import { NavLink } from "@/components/nav-item";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { deliNavLinks } from "@/lib/data.nav";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import DeliMobileMenu from "./deli-mobile-menu";

export default function HeaderDeli() {
  const pathname = usePathname();
  const isHome = pathname === "/rumi-deli";
  const [activeId, setActiveId] = useState<string | null>(null);
  const { isVisible: bannerVisible, isClosing: bannerClosing, handleClose: closeBanner } = useB2BBannerState();

  // Calculate if banner is actually showing
  const showBanner = bannerVisible && !bannerClosing;

  useEffect(() => {
    if (!isHome) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // check if top sentinel is visible
        const topEntry = entries.find(
          (entry) => entry.target.id === "top-sentinel" && entry.isIntersecting
        );
        if (topEntry) {
          requestAnimationFrame(() => setActiveId(null));
          return;
        }

        // pick the most visible section to avoid rapid toggling
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const nextId = visible?.target.id || null;

        // prevent unnecessary state updates
        if (nextId && nextId !== activeId) {
          requestAnimationFrame(() =>
            setActiveId((prev) => (prev === nextId ? prev : nextId))
          );
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome]); // don't include activeId to keep observer stable

  return (
    <>
      <B2BBanner isVisible={bannerVisible} isClosing={bannerClosing} onClose={closeBanner} />
      <header
        style={{ top: showBanner ? "40px" : "0px" }}
        className="fixed left-0 right-0 z-50 border-b border-gray-200 bg-background/80 backdrop-blur transition-all duration-300 ease-out
dark:border-[#3a2a1f] dark:bg-[#1b140d]/80"
      >
      <div className="mx-auto flex items-center justify-between container-inner py-4">
        {/* Logo */}
        <Link
          href="/rumi-deli"
          className="flex items-center"
          aria-label="Rumi — Home"
          onClick={() => setActiveId(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-rumi-deli.svg"
            alt="Rumi Deli Logo"
            className="w-32 h-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {deliNavLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              activeId={activeId}
              pathname={pathname}
            />
          ))}
        </nav>

        {/* Right Side with mobile menu */}
        <div className="flex items-center space-x-4">
          <Button asChild className="w-full flex items-center" variant={"link"}>
            <Link className="hidden md:flex max-w-fit" href="/">
              <ArrowLeft />
              To Rumi Café
            </Link>
          </Button>
          <ThemeToggle />
          <DeliMobileMenu activeId={activeId} pathname={pathname} />
        </div>
      </div>
    </header>
    </>
  );
}
