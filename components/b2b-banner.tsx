"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "rumi-b2b-banner-dismissed";
export const BANNER_HEIGHT = 40;

export function useB2BBannerState() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem(STORAGE_KEY);
    if (!isDismissed) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      localStorage.setItem(STORAGE_KEY, "true");
      window.dispatchEvent(new Event("b2b-banner-closed"));
    }, 300);
  };

  return { isVisible, isClosing, handleClose };
}

// Simple hook to check if banner is showing (for components that need to adjust their position)
export function useIsBannerVisible() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem(STORAGE_KEY);
    setIsVisible(!isDismissed);

    // Listen for storage changes (in case banner is dismissed)
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setIsVisible(!e.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);

    // Also listen for custom event for same-tab updates
    const handleBannerClose = () => setIsVisible(false);
    window.addEventListener("b2b-banner-closed", handleBannerClose);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("b2b-banner-closed", handleBannerClose);
    };
  }, []);

  return isVisible;
}

export default function B2BBanner({
  isVisible,
  isClosing,
  onClose,
}: {
  isVisible: boolean;
  isClosing: boolean;
  onClose: () => void;
}) {
  if (!isVisible) return null;

  return (
    <div
      className={`
        fixed top-0 left-0 right-0 z-60 w-full
        bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900
        dark:from-primary-950 dark:via-primary-900 dark:to-primary-950
        border-b border-primary-700/30 dark:border-primary-700/20
        transition-all duration-300 ease-out
        shimmer shimmer-dark
        ${isClosing ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}
      `}
    >
      <div className="container-inner py-2.5 md:py-2">
        <div className="flex items-center justify-between gap-4">
          {/* Content */}
          <div className="flex flex-1 items-center justify-center gap-2 md:gap-4 text-center">
            <p className="text-xs md:text-sm text-primary-100 font-medium">
              <span className="hidden sm:inline">🥖 </span>
              <span className="font-semibold text-white">B2B Supply:</span>
              <span className="hidden sm:inline"> Fresh bread & cakes for cafés, offices & events.</span>
              <span className="sm:hidden"> Wholesale for businesses</span>
            </p>
            <Button
              asChild
              size="sm"
              variant="secondary"
              className="h-7 px-3 text-xs font-semibold bg-white/95 hover:bg-white text-primary-900 border-0 shadow-sm"
            >
              <Link href="/contact" className="flex items-center gap-1.5">
                <span className="hidden sm:inline">Contact for wholesale</span>
                <span className="sm:hidden">Contact</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1.5 rounded-full text-primary-300 hover:text-white hover:bg-primary-700/50 transition-colors duration-200"
            aria-label="Dismiss banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
