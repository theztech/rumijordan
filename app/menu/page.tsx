"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rumiMenu } from "@/lib/data.rumi-menu";
import { cn, slug } from "@/lib/utils";
import clsx from "clsx";
import Image from "next/image";
import { useRef } from "react";
import SVGIllustrationMenu from "../../public/rumi-menu/svg-group-menu.svg";

export default function OurMenu() {
  const defaultValue = slug(rumiMenu[0].label);
  const tabsRef = useRef<HTMLDivElement | null>(null);

  const handleTabChange = () => {
    if (!tabsRef.current) return;
    const offset = 85;
    const top =
      tabsRef.current.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section className="bg-rumi-50 dark:bg-gray-900 pt-24 dotted-bg border">
      <div className="items-center py-8 px-4 mx-auto max-w-5xl grid lg:grid-cols-2 lg:gap-16 lg:py-16 lg:px-6">
        <div className="max-w-[50%] lg:max-w-[75%] mx-auto">
          <Image src={SVGIllustrationMenu} alt="SVG Illustration for Menu" />
        </div>

        <div className="sm:text-lg dark:text-gray-400 max-lg:max-w-xl max-lg:mx-auto max-lg:text-center">
          <h2 className="mb-4 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Crafted with care, served with heart{" "}
          </h2>
          <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
            From morning coffee to evening tea, every cup and bite reflects our
            love for simple, honest flavor.
          </p>

          <Button
            className="uppercase max-md:hidden rounded-2xl"
            onClick={handleTabChange}
          >
            {" "}
            Explore Our Menu Now{" "}
          </Button>
        </div>
      </div>

      <main
        className="max-w-7xl lg:px-6 px-0 mx-6 md:mx-auto bg-rumi-100 dark:bg-gray-900 lg:py-8 border rounded-2xl mb-16"
        id="menu-section"
      >
        <Tabs
          defaultValue={defaultValue}
          ref={tabsRef}
          className="max-w-5xl mx-auto"
          onValueChange={handleTabChange}
        >
          <div className="sticky z-30 top-[67px] md:top-[75px] w-full p-4 backdrop-blur bg-rumi-100/80 dark:bg-gray-900/80">
            <TabsList className="rounded-2xl border-b border-rumi-200 p-0 w-full bg-rumi-200 dark:bg-gray-800 dark:border-0">
              {rumiMenu.map((section) => (
                <TabsTrigger
                  key={section.label}
                  value={slug(section.label)}
                  className={cn(
                    "text-sm md:text-md data-[state=active]:border-primary dark:data-[state=active]:border-primary",
                    "data-[state=active]:text-foreground text-gray-800 dark:text-muted-foreground",
                    "hover:text-foreground dark:hover:text-foreground hover:border-muted-foreground/30 h-full",
                    "rounded-2xl border-0 border-transparent data-[state=active]:shadow-none max-md:nth-of-type-[n+3]:hidden font-extrabold"
                  )}
                >
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsList className="rounded-2xl border-b border-rumi-200 p-0 w-full bg-rumi-200 dark:bg-gray-800 dark:border-0 mt-4 md:hidden">
              {rumiMenu.slice(2, 4).map((section) => (
                <TabsTrigger
                  key={section.label}
                  value={slug(section.label)}
                  className={cn(
                    "text-sm md:text-md data-[state=active]:border-primary dark:data-[state=active]:border-primary",
                    "data-[state=active]:text-foreground text-gray-800 dark:text-muted-foreground",
                    "hover:text-foreground dark:hover:text-foreground hover:border-muted-foreground/30 h-full",
                    "rounded-2xl border-0 border-transparent data-[state=active]:shadow-none font-extrabold"
                  )}
                >
                  {section.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {rumiMenu.map((section) => (
            <TabsContent key={section.label} value={slug(section.label)}>
              <div className="rounded-lg p-10 flex flex-col gap-6 mx-auto mt-4 md:mt-8 relative">
                <div
                  aria-hidden="true"
                  data-testid={section.illustrationPos}
                  className={clsx(
                    "flex pointer-events-none absolute inset-0 items-baseline",
                    "transform md:-translate-y-10 z-0",
                    `justify-${section.illustrationPos || "start"}`
                  )}
                >
                  {!!section.illustration && (
                    <Image
                      src={section.illustration}
                      alt=""
                      className="
                          w-[min(720px,82%)]
                          opacity-25
                          mix-blend-multiply
                          mask-[radial-gradient(ellipse_at_center,black_75%,transparent_85%)]
                          select-none
                        "
                    />
                  )}
                </div>

                <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-rumi-500 w-full text-center">
                  {section.label}
                </h2>

                {section.items.map((item) => (
                  <div
                    key={item.name}
                    className="group
                     relative
                     py-1
                     -mx-4
                    "
                  >
                    <div className="flex items-center gap-3">
                      <h3 className="text- md:text-lg font-semibold text-gray-900 dark:text-rumi-50">
                        {item.name}
                      </h3>

                      {/* dotted leader */}
                      <div className="flex-1 border-t border-dotted border-rumi-800 dark:border-rumi-50 translate-y-1" />

                      <div className="text-md font-extrabold text-rumi-900 dark:text-rumi-50 tabular-nums">
                        {item.price} JD
                      </div>
                    </div>

                    {!!item.description && (
                      <p className=" dark:text-rumi-50 mt-2 text-sm text-gray-700 group-hover:text-foreground/80">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </section>
  );
}
