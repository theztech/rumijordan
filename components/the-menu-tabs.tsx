"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MenuSection, MenuTab } from "@/lib/data.menus";

import { cn } from "@/lib/utils";
import { Clock, Plus } from "lucide-react";
import * as React from "react";
import { Badge } from "./ui/badge";
import { Divider } from "./subtle-divider";

export default function TheMenuTabs({
  menuTabs,
  menuSections,
}: {
  menuTabs: MenuTab[];
  menuSections: MenuSection[];
}) {
  const [currentValue, setCurrentValue] = React.useState<string>(
    menuTabs[0].value
  );

  const tabsRef = React.useRef<HTMLDivElement | null>(null);

  const handleTabChange = (value: string) => {
    setCurrentValue(value);

    if (!tabsRef.current) return;

    const offset = 85;
    const top = tabsRef.current.offsetTop - offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  return (
    <Tabs
      ref={tabsRef}
      value={currentValue}
      onValueChange={handleTabChange}
      className="w-full"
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
          <div
            className={cn(
              "relative z-20 flex items-center justify-between gap-3"
            )}
          >
            {/*label on the left */}
            <div className="hidden md:block text-[11px] font-semibold tracking-[0.18em] uppercase text-primary-700/80 dark:text-primary-200/80">
              Menu Categories
            </div>

            <TabsList
              className={cn(
                "flex h-auto w-full items-center justify-start gap-1.5 md:gap-2",
                "overflow-x-auto scrollbar-none",
                // visible pill bg
                "bg-primary-100/90 dark:bg-primary-900/70",
                "rounded-full px-2 py-1.5 shadow-inner"
              )}
            >
              {menuTabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className={tabTriggerClass}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>
      </div>

      {/* Content */}
      {menuTabs.map((tab) => {
        const section = menuSections.find((s) => s.label === tab.sectionLabel);

        if (!section) return null;

        return (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="py-8 container-inner w-full group"
          >
            <div
              className={cn(
                "flex flex-col gap-6 mx-auto mt-4 md:mt-8 relative",
                "rounded-3xl bg-primary-50 shadow-sm bg-dotted",
                "dark:border-primary-800 dark:bg-primary-900/70",
                "px-6 py-7 md:px-8 md:py-9",
                "border hover:border-primary transition-colors duration-300"
              )}
            >
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 z-0 flex transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                  section.illustrationPos === "end"
                    ? "justify-end"
                    : "justify-start",
                  "items-end md:items-start",
                  // hover animation
                  "group-hover:translate-y-[25px] group-hover:scale-[1.03] group-hover:opacity-90"
                )}
              >
                {!!section.illustration && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={section.illustration}
                    alt=""
                    className={cn(
                      "select-none",
                      "opacity-15 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                      "mix-blend-multiply dark:mix-blend-overlay",
                      "max-w-[600px] md:max-w-[50%]", // fixed your wrong max-w class
                      "w-[75%] md:w-[50%]",
                      "mask-[radial-gradient(circle_at_center,black_65%,transparent_85%)]"
                    )}
                  />
                )}
              </div>

              <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-primary-500 w-full text-center">
                {section.label}
              </h2>

              {section.items.map((item) => (
                <div
                  key={item.name}
                  className={cn(
                    "group relative py-1",
                    item.isSmaller && "text-sm"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-gray-900 dark:text-primary-50">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <Badge className={cn("text-[10px]")} variant={"default"}>
                        {item.badge}
                        {item.badge === "ADD-ON" && <Plus />}
                      </Badge>
                    )}

                    {/* dotted leader */}
                    <div className="flex-1 border-t border-dotted border-primary-800 dark:border-primary-50 translate-y-1" />

                    <div className="text-md font-extrabold text-primary-900 dark:text-primary-50 tabular-nums">
                      {item.price}
                    </div>
                  </div>

                  {!!item.description && (
                    <p className=" dark:text-primary-50 mt-2 text-sm text-gray-600 group-hover:text-primary-500">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
        );
      })}

      <Divider />
      <footer className="mx-auto max-w-3xl text-center text-xs text-primary-800/70 dark:text-primary-100/60 space-y-3">
        <p>
          Prices are in Jordanian Dinar. Please ask our team about allergens or
          dietary preferences.
        </p>
        <p> WHOLE CAKE ORDERS AVAILABLE WITH HOUR NOTICE. ASK OUR TEAM </p>

        <div className="mt-10">
          <Divider />
          <p className="uppercase font-semibold text-primary-900 dark:text-primary-200 tracking-wide flex items-center justify-center gap-1.5">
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
