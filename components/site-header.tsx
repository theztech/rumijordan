"use client";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data.nav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileMenu from "./mobile-menu";
import { NavLink } from "./nav-item";
import { ArrowRight } from "lucide-react";
import B2BBanner, { useB2BBannerState } from "./b2b-banner";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isContactPage = pathname === "/contact";
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isVisible: bannerVisible, isClosing: bannerClosing, handleClose: closeBanner } = useB2BBannerState();

  // Calculate if banner is actually showing (visible, not closing, and not on contact page)
  const showBanner = bannerVisible && !bannerClosing && !isContactPage;

  // Handle scroll state for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      {!isContactPage && (
        <B2BBanner isVisible={bannerVisible} isClosing={bannerClosing} onClose={closeBanner} />
      )}
      <header
        style={{ top: showBanner ? "40px" : "0px" }}
        className={`
        fixed left-0 right-0 z-50
        transition-all duration-300 ease-out
        ${
          isScrolled
            ? "border-b border-primary-200/40 dark:border-primary-800/40 bg-background/95 dark:bg-[#1b140d]/95 backdrop-blur-xl shadow-sm shadow-primary-900/5 dark:shadow-primary-900/20"
            : "border-b border-transparent bg-background/70 dark:bg-[#1b140d]/70 backdrop-blur-md"
        }
      `}
      >
      <div
        className={`mx-auto flex items-center justify-between container-inner transition-all duration-500 ease-out ${
          isScrolled ? "py-3 md:py-3.5" : "py-5 md:py-6"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center group transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
          aria-label="Rumi — Home"
          onClick={() => setActiveId(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-rumi.svg"
            alt="Rumi Cafe Logo"
            className={`h-auto transition-all duration-500 ease-out ${
              isScrolled
                ? "w-28 md:w-32"
                : "w-36 md:w-40"
            } group-hover:opacity-90`}
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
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
        <div className="flex items-center gap-3 md:gap-4">
          <Button
            asChild
            variant="default"
            size={isScrolled ? "default" : "lg"}
            className="hidden md:inline-flex group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20 dark:hover:shadow-primary-500/10 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Link href="/rumi-deli" className="flex items-center gap-2">
              <span className="relative z-10">Explore Rumi Deli</span>
              <ArrowRight className="h-4 w-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>

          <div className="flex items-center">
            <ThemeToggle />
          </div>
          <MobileMenu activeId={activeId} pathname={pathname} />
        </div>
      </div>
    </header>
    </>
  );
}
