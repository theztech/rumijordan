"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RumiMenuSection } from "@/lib/get-menu";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import * as React from "react";
import B2BAlert from "./b2b-alert";
import { BANNER_HEIGHT, useIsBannerVisible } from "./b2b-banner";
import MenuItemsList from "./menu-items-list";
import { Divider } from "./subtle-divider";

export default function TheMenuTabs({
  menuSections,
  categoryHeadingLevel = 2,
  menuUnavailable = false,
}: {
  menuSections: RumiMenuSection[];
  categoryHeadingLevel?: 2 | 3;
  menuUnavailable?: boolean;
}) {
  const [currentValue, setCurrentValue] = React.useState<string>(
    menuSections[0]?.id ?? ""
  );
  const isBannerVisible = useIsBannerVisible();

  // We scroll the whole Tabs root into view when switching sections
  const tabsRef = React.useRef<HTMLDivElement | null>(null);

  const handleTabChange = React.useCallback((value: string) => {
    setCurrentValue(value);

    if (!tabsRef.current) return;

    window.requestAnimationFrame(() => {
      tabsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, []);

  if (!menuSections.length) {
    return (
      <p role="status" className="container-inner text-center text-primary-700 dark:text-primary-200">
        The menu is temporarily unavailable. Please check back soon.
      </p>
    );
  }

  return (
    <>
      {menuUnavailable && (
        <p role="status" className="container-inner text-center text-primary-700 dark:text-primary-200">
          Some menu sections are temporarily unavailable. Please check back soon.
        </p>
      )}
      <Tabs
        ref={tabsRef}
        value={currentValue}
        onValueChange={handleTabChange}
        style={{ scrollMarginTop: isBannerVisible ? `${85 + BANNER_HEIGHT}px` : "85px" }}
        className="w-full"
      >
        {/* Sticky tab bar - cleaner design */}
        <div
          style={{ top: isBannerVisible ? `${75 + BANNER_HEIGHT}px` : "75px" }}
          className={cn(
            "sticky z-30 w-full transition-all duration-300",
            "border-b border-primary-200/50 dark:border-primary-800/30",
            "bg-background/98 dark:bg-background/98",
            "backdrop-blur-md"
          )}
        >
          <div className="container-inner py-4 md:py-5">
            <TabsList
              className={cn(
                "flex h-auto w-full items-center justify-start md:justify-center gap-1 md:gap-2",
                "overflow-x-auto scrollbar-none",
                "bg-transparent p-0",
                "border-none",
                "scroll-smooth"
              )}
              aria-label="Menu categories"
            >
              {menuSections.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={tabTriggerClass}
                >
                  {tab.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>

        {/* Content */}
        {menuSections.map((section) => <TabsContent
          key={section.id}
          value={section.id}
          forceMount
          hidden={currentValue !== section.id}
          className="py-10 md:py-14 container-inner w-full group"
        >
          <div
            className={cn(
              "relative mx-auto max-w-4xl flex flex-col gap-8 md:gap-10",
              "bg-card/50 dark:bg-card/30",
              "rounded-2xl md:rounded-3xl",
              "border border-primary-200/40 dark:border-primary-800/30",
              "px-6 py-8 md:px-12 md:py-12",
              "shadow-sm",
              "backdrop-blur-sm"
            )}
          >
            {/* section illustration + title */}
            <div className="relative w-full flex flex-col items-center gap-4">
              {section.illustration && (
                <motion.img
                  src={`/images/illustrations/${section.illustration}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, y: 30, scale: 0.92, filter: "blur(6px)" }}
                  animate={{ opacity: 0.25, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, scale: 1.02, filter: "blur(4px)" }}
                  transition={{
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "absolute inset-0 mx-auto top-0",
                    "w-2/3 md:w-1/2 max-w-[500px]",
                    "z-0",
                    "pointer-events-none select-none object-contain",
                    "mix-blend-multiply dark:mix-blend-overlay dark:opacity-[0.28]"
                  )}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              {categoryHeadingLevel === 3 ? (
                <h3 className="relative z-10 text-center text-xl md:text-3xl font-semibold tracking-[0.15em] uppercase text-primary-600 dark:text-primary-400">{section.title}</h3>
              ) : (
                <h2 className="relative z-10 text-center text-xl md:text-3xl font-semibold tracking-[0.15em] uppercase text-primary-600 dark:text-primary-400">{section.title}</h2>
              )}
              
              {/* Subtle decorative line */}
              <div className="relative z-10 w-16 h-px bg-gradient-to-r from-transparent via-primary-300/60 to-transparent dark:via-primary-600/40" />
            </div>

            {/* items */}
            <MenuItemsList items={section.items} headingLevel={categoryHeadingLevel === 3 ? 4 : 3} />
          </div>
        </TabsContent>)}

        <Divider />

        <footer className="mx-auto mt-10 md:mt-12 max-w-3xl space-y-4 text-center text-sm text-primary-700/70 dark:text-primary-200/60">
          <div className="space-y-2">
            <p>
              Prices are in Jordanian Dinar. Please ask our team about allergens
              or dietary preferences.
            </p>
            <p className="text-xs">
              WHOLE CAKE ORDERS AVAILABLE WITH{" "}
              <span className="font-semibold">24-HOUR </span> NOTICE. ASK OUR
              TEAM.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-primary-200/40 dark:border-primary-800/30">
            <p className="flex items-center justify-center gap-2 font-medium uppercase tracking-wider text-sm text-primary-800 dark:text-primary-200 mb-4">
              <Clock className="h-4 w-4 opacity-70" />
              Opening Hours
            </p>
            <ul className="space-y-1.5 text-sm">
              <li>Saturday – Thursday: 7:00 AM – 11:30 PM</li>
              <li>Friday: 7:00 AM – prayer time</li>
              <li>Friday: after Friday’s prayer – 11:30 PM</li>
            </ul>
          </div>
        </footer>
      </Tabs>
      <B2BAlert />
    </>
  );
}

const tabTriggerClass = cn(
  "whitespace-nowrap rounded-lg border border-transparent",
  "px-4 py-2 md:px-5 md:py-2.5",
  "text-sm md:text-base",
  "font-medium tracking-wide",
  "text-primary-700/80 dark:text-primary-200/70",
  "bg-transparent",
  "flex-shrink-0",
  "hover:bg-primary-100/60 dark:hover:bg-primary-900/30",
  "hover:text-primary-900 dark:hover:text-primary-100",
  "transition-all duration-200",
  "data-[state=active]:bg-primary-600 dark:data-[state=active]:bg-primary-500",
  "data-[state=active]:text-primary-50 dark:data-[state=active]:text-primary-900",
  "data-[state=active]:border-primary-600 dark:data-[state=active]:border-primary-500",
  "data-[state=active]:shadow-sm"
);
