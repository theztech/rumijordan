"use client";

import B2BAlert from "@/components/b2b-alert";
import { SVGLine } from "@/components/svg-line";
import TheMenuTabs from "@/components/the-menu-tabs";
import { RumiMenuSection } from "@/lib/get-menu";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function TheDeliMenu({
  menuSections,
  menuUnavailable = false,
}: {
  menuSections: RumiMenuSection[];
  menuUnavailable?: boolean;
}) {
  return (
    <section
      id="deli-menu"
      aria-label="Rumi Deli Menu"
      className="bg-primary-50 dark:bg-background py-14 md:py-20 bg-dotted"
    >
      <div className="container-inner mb-10">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.1,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl mx-auto text-center relative"
        >
          <p className="eyebrow inline-flex items-center justify-center gap-2">
            Our Deli Menu <SVGLine />
          </p>

          <h2 className="section-heading">
            Crafted with care, served <br className="hidden md:block" />
            with warmth
          </h2>

          <p className="section-description mx-auto">
            From hearty platters to freshly baked bread, every bite at Rumi Deli
            celebrates simple, honest flavor.
          </p>

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0",
              "flex items-center justify-center"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/illustrations/deli-menu-illustration.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className={cn(
                "select-none object-contain",
                "opacity-[0.15]",
                "mix-blend-multiply dark:mix-blend-overlay",
                "w-3/4 md:w-1/2 max-w-[700px]",
                "mask-[radial-gradient(circle_at_center,black_65%,transparent_85%)]"
              )}
            />
          </div>
        </motion.div>

        <B2BAlert />
      </div>
      <TheMenuTabs menuSections={menuSections} categoryHeadingLevel={3} menuUnavailable={menuUnavailable} />
    </section>
  );
}
