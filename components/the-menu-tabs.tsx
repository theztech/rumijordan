"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RumiMenuSection } from "@/lib/get-menu";
import { cn } from "@/lib/utils";
import { Clock } from "lucide-react";
import * as React from "react";
import B2BAlert from "./b2b-alert";
import MenuItemsList from "./menu-items-list";
import { Divider } from "./subtle-divider";

export default function TheMenuTabs({
  menuSections,
}: {
  menuSections: RumiMenuSection[];
}) {
  const [currentValue, setCurrentValue] = React.useState<string>(
    menuSections[0]?.id ?? ""
  );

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

  if (!menuSections.length) return null;

  const activeSection =
    menuSections.find((s) => s.id === currentValue) ?? menuSections[0];

  return (
    <>
      <Tabs
        ref={tabsRef}
        value={currentValue}
        onValueChange={handleTabChange}
        className="w-full scroll-mt-[85px]"
      >
        {/* Sticky tab bar */}
        <div
          className={cn(
            "sticky top-[75px] z-30 w-full",
            "border-b border-primary-200/70 dark:border-primary-800/70",
            "bg-primary-50/95 dark:bg-background/95",
            "backdrop-blur-sm shadow-sm"
          )}
        >
          <div className="relative container-inner py-3">
            {/* edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10">
              <div className="absolute left-0 top-0 h-full w-10 bg-linear-to-r from-primary-50 via-primary-50/60 to-transparent dark:from-background dark:via-background/60" />
              <div className="absolute right-0 top-0 h-full w-10 bg-linear-to-l from-primary-50 via-primary-50/60 to-transparent dark:from-background dark:via-background/60" />
            </div>

            {/* inner pill container for tabs */}
            <div className="relative z-20 flex items-center justify-between gap-3">
              {/* label on the left */}
              <div className="hidden md:block text-[11px] font-semibold tracking-[0.18em] uppercase text-primary-700/80 dark:text-primary-200/80">
                Menu Categories
              </div>

              <TabsList
                className={cn(
                  "flex h-auto w-full items-center justify-start gap-1.5 md:gap-2",
                  "overflow-x-auto scrollbar-none",
                  "bg-primary-100/90 dark:bg-primary-900/70",
                  "rounded-full px-2 py-1.5 shadow-inner"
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
        </div>

        {/* Content */}

        <TabsContent
          key={activeSection.id}
          value={activeSection.id}
          className="py-8 container-inner w-full group"
        >
          <div
            className={cn(
              "relative mx-auto mt-4 md:mt-8 flex flex-col gap-6",
              "rounded-3xl bg-primary-50 bg-dotted shadow-sm",
              "dark:border-primary-800 dark:bg-primary-900/70",
              "px-6 py-7 md:px-8 md:py-9",
              "border hover:border-primary transition-colors duration-300"
            )}
          >
            {/* section illustration + title */}
            <div className="relative w-full flex justify-center">
              {activeSection.illustration && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/images/illustrations/${activeSection.illustration}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 mx-auto",
                    "w-3/4 md:w-1/2 max-w-[700px]",
                    "opacity-[0.15] z-0",
                    "pointer-events-none select-none object-contain",
                    "mix-blend-multiply dark:mix-blend-overlay",
                    "mask-[radial-gradient(circle_at_center,black_65%,transparent_85%)]"
                  )}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              <h2 className="relative z-10 text-center text-2xl md:text-4xl font-bold uppercase tracking-widest text-primary-500">
                {activeSection.title}
              </h2>
            </div>

            {/* items */}
            <MenuItemsList items={activeSection.items} />
          </div>
        </TabsContent>

        <Divider />

        <footer className="mx-auto mt-6 max-w-3xl space-y-3 text-center text-xs text-primary-800/70 dark:text-primary-100/60">
          <p>
            Prices are in Jordanian Dinar. Please ask our team about allergens
            or dietary preferences.
          </p>
          <p>
            WHOLE CAKE ORDERS AVAILABLE WITH{" "}
            <span className="font-extrabold">24-HOUR </span> NOTICE. ASK OUR
            TEAM.
          </p>

          <div className="mt-8">
            <Divider />
            <p className="mt-4 flex items-center justify-center gap-1.5 font-semibold uppercase tracking-wide text-primary-900 dark:text-primary-200">
              <Clock className="h-3.5 w-3.5 opacity-80" />
              Opening Hours
            </p>
            <ul className="mt-2 space-y-1">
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
  "whitespace-nowrap rounded-full border border-transparent px-3.5 py-1.5 text-xs md:text-sm",
  "font-medium tracking-[0.09em] uppercase",
  "text-primary-800/80 dark:text-primary-100/70",
  "bg-primary-50/70 dark:bg-primary-900/30",
  "hover:bg-primary-100 dark:hover:bg-primary-900/50",
  "transition-colors duration-200",
  "data-[state=active]:bg-primary-900 data-[state=active]:text-primary-50",
  "data-[state=active]:border-primary-900 data-[state=active]:shadow-sm"
);
