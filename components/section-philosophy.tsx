"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Armchair, Coffee, HeartHandshake, TreePalm } from "lucide-react";
import Image from "next/image";
import ImageSection from "../public/images/image-pt-5.webp";
import { SVGLine } from "./svg-line";

const philosophies = [
  {
    icon: Coffee,
    label: "Craft",
    description:
      "Every plate and cup at Rumi begins with attention. From coffee and tea to our cakes and seasonal dishes, everything is prepared with care, using quality ingredients and methods that honor flavor and tradition. Each item reflects the patience and precision that define our kitchen and bar, where the process matters as much as the result.",
  },
  {
    icon: Armchair,
    label: "Space",
    description:
      "Rumi’s design is rooted in craftsmanship and quiet detail. Hand-cut tiles, painted surfaces, and custom-made lights reflect an attention to material and mood. Along the façade, wide windows connect inside and out, letting light move naturally through the café and across tones of green and wood. The result is an atmosphere that feels open, lived in, and quietly alive.",
  },
  {
    icon: HeartHandshake,
    label: "Community",
    description:
      "Over the years, Rumi has grown with its people. Children who once came with their parents now arrive with friends, settling into the same corners that once held their childhood mornings. Travelers and old visitors still find their way back, drawn by a sense of ease that time doesn’t alter. Inside, people greet one another with quiet familiarity. Even without names, there’s a warmth that makes everyone part of the place.",
  },
  {
    icon: TreePalm,
    label: "Presence",
    description:
      "Rumi’s atmosphere is defined by balance. The music, the pace, and the quiet rules of the place create a sense of ease that people recognize and respect. It has become a landmark in the city, not for its size but for its character, a place where people arrive and immediately know how to be. Every sound and movement feels part of a larger harmony, familiar yet always alive.",
  },
];

export default function SectionOurPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className={cn(
        "relative overflow-hidden",
        // slightly deeper + warmer than Our Story
        "bg-primary-200/80 dark:bg-background",
        "border-t border-primary-100/80 dark:border-primary-800"
      )}
    >
      <div className="container-inner relative py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.1,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p
            id="philosophy-title"
            className="eyebrow inline-flex items-center justify-center gap-2"
          >
            Our Philosophy <SVGLine />
          </p>

          <h2 id="philosophy-heading" className="section-heading">
            Designed for the art of being present
          </h2>

          <p className="section-description mx-auto">
            Born in Jabal Al-Lweibdeh and shaped by a Mediterranean rhythm, Rumi
            is a reflection of thoughtful design, sincere craft, and a belief
            that beauty lives in the everyday.
          </p>
        </motion.div>

        {/* Layout: portrait image + timeline cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.25,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20"
        >
          {/* Larger portrait image */}
          <div className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              <div className="absolute -inset-8 rounded-3xl bg-linear-to-tr from-primary-100/60 via-transparent to-primary-200/60 blur-xl dark:from-primary-900/20 dark:via-transparent dark:to-primary-700/25" />
              <figure className="relative overflow-hidden rounded-3xl border border-primary-100/80 bg-primary-50/60 shadow-2xl shadow-primary-900/10 dark:border-primary-800 dark:bg-primary-900/60">
                <Image
                  src={ImageSection}
                  alt="Rumi Interior Counter with light"
                  className="w-full object-cover h-full"
                  priority
                />
                <figcaption className="px-4 pb-4 pt-3 text-xs text-gray-600/90 dark:text-primary-400/90">
                  Light inside Rumi at 7:00 AM
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Timeline-style philosophy list */}
          <div className="order-1 lg:order-2">
            <div className="relative pl-6">
              {/* Decorative vertical line */}
              <div className="pointer-events-none absolute left-2 top-0 hidden h-full w-px bg-linear-to-b from-primary-300 via-primary-200/40 to-primary-100/0 dark:from-primary-600 dark:via-primary-700/40 dark:to-primary-900/0 lg:block" />

              <div className="space-y-10">
                {philosophies.map((item, index) => {
                  const Icon = item.icon;
                  const isLast = index === philosophies.length - 1;
                  return (
                    <article key={item.label} className="relative flex gap-4">
                      {/* Icon + connector */}
                      <div className="relative shrink-0">
                        {!isLast && (
                          <span className="pointer-events-none absolute left-[11px] top-7 h-full w-px bg-primary-200/70 dark:bg-primary-700/80 lg:hidden" />
                        )}
                        <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 ring-2 ring-primary-200 dark:bg-primary-900 dark:ring-primary-700">
                          <Icon className="h-4 w-4 text-primary-900 dark:text-primary-50" />
                        </div>
                      </div>

                      {/* Text block */}
                      <div className="rounded-2xl border border-primary-100/70 bg-primary-50 p-5 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:shadow-md dark:border-primary-800 dark:bg-primary-900/80">
                        <h3 className="text-base font-semibold tracking-tight text-gray-900 dark:text-primary-50 md:text-lg">
                          {item.label}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-primary-300 md:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
