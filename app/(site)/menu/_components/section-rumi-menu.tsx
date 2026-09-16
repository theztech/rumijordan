"use client";
import B2BAlert from "@/components/b2b-alert";
import { SVGLine } from "@/components/svg-line";
import TheMenuTabs from "@/components/the-menu-tabs";
import { RumiMenuSection } from "@/lib/get-menu";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function SectionRumiMenu({
  menuSections,
  menuUnavailable = false,
}: {
  menuSections: RumiMenuSection[];
  menuUnavailable?: boolean;
}) {
  return (
    <section
      id="our-menu"
      aria-labelledby="our-menu-heading"
      className="bg-background dark:bg-background pb-16 pt-28 md:pb-24 md:pt-36"
    >
      <div className="container-inner mb-12 md:mb-16">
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
          className="max-w-4xl mx-auto text-center relative"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="eyebrow inline-flex items-center justify-center gap-2 mb-6"
          >
            Our Menu <SVGLine />
          </motion.p>

          <motion.h1
            id="our-menu-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="section-heading mb-6"
          >
            Crafted with care, served <br className="hidden md:block" /> with
            heart
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="section-description mx-auto text-primary-700/80 dark:text-primary-200/70"
          >
            From morning coffee to evening tea, every cup and bite reflects our
            love for simple, honest flavor.
          </motion.p>

          {/* Subtle illustration background */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0",
              "flex items-center justify-center",
              "-top-8 md:-top-12"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/illustrations/rumi-menu-illustration.webp"
              alt=""
              className={cn(
                "select-none",
                "opacity-[0.20] dark:opacity-[0.25]",
                "mix-blend-multiply dark:mix-blend-overlay",
                "max-w-[500px] md:max-w-[650px]",
                "w-[60%] md:w-[45%]",
                "object-contain"
              )}
            />
          </div>
        </motion.div>
        <B2BAlert />
      </div>

      <TheMenuTabs menuSections={menuSections} menuUnavailable={menuUnavailable} />
    </section>
  );
}
