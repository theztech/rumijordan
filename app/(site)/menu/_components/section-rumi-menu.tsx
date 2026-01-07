"use client";
import B2BAlert from "@/components/b2b-alert";
import { SVGLine } from "@/components/svg-line";
import TheMenuTabs from "@/components/the-menu-tabs";
import { RumiMenuSection } from "@/lib/get-menu";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function SectionRumiMenu({
  menuSections,
}: {
  menuSections: RumiMenuSection[];
}) {
  return (
    <section
      id="our-menu"
      aria-labelledby="our-menu-heading"
      className="bg-primary-100 dark:bg-background pb-14 pt-32 md:pb-20 md:pt-42 bg-dotted"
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
            Our Menu <SVGLine />
          </p>

          <h2 id="our-menu-heading" className="section-heading">
            Crafted with care, served <br className="hidden md:block" /> with
            heart
          </h2>

          <p className="section-description mx-auto">
            From morning coffee to evening tea, every cup and bite reflects our
            love for simple, honest flavor.
          </p>

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0",
              "flex items-center justify-start"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/illustrations/rumi-menu-illustration.webp"
              alt=""
              className={cn(
                "select-none",
                "opacity-40",
                "mix-blend-multiply dark:mix-blend-overlay",
                "max-w-[600px] md:max-w-[700px]",
                "w-[75%] md:w-[50%]",
                "mask-[radial-gradient(circle_at_center,black_65%,transparent_85%)]"
              )}
            />
          </div>
        </motion.div>
        <B2BAlert />
      </div>

      <TheMenuTabs menuSections={menuSections} />
    </section>
  );
}
