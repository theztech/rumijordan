"use client";

import { SVGLine } from "@/components/svg-line";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

const baseStoryImages = [
  {
    src: "/images/deli/image-pt-1.webp",
  },
  {
    src: "/images/deli/image-pt-2.webp",
  },
];

export default function SectionOurDeliStory() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className={cn(
        "relative overflow-hidden",
        "bg-primary-50/70 dark:bg-background",
        "bg-dotted"
      )}
    >
      <div className="container-inner relative py-14 md:py-20">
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
          className="max-w-3xl mx-auto text-center"
        >
          <p className="eyebrow inline-flex items-center justify-center gap-2">
            Our Story <SVGLine />
          </p>

          <h2 id="our-story-heading" className="section-heading">
            From a small kitchen to a place of daily plates and dough
          </h2>

          <p className="section-description mx-auto">
            What began inside Rumi Café grew into a space where platters,
            sandwiches, manaqeesh, and warm bread are prepared with the same
            calm craft and everyday rhythm.
          </p>
        </motion.div>

        {/* layout */}
        <div
          className={cn(
            "mt-12 max-w-7xl mx-auto items-center",
            "grid gap-12",
            "lg:grid-cols-2"
          )}
        >
          {/* LEFT COLUMN — STORY TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.25,
            }}
            viewport={{ once: true, amount: 0.3 }}
            className={cn(
              "relative mg:max-w-xl",
              "text-base md:text-lg leading-relaxed",
              "text-primary-800/90 dark:text-primary-100/80",
              "space-y-5"
            )}
          >
            <p>
              Rumi Deli began inside the kitchen of Rumi Café and grew into a
              space of its own. It carries the same spirit yet follows a
              different rhythm. What started as a place to prepare food for the
              café became a workshop where we test, learn, and make every day.
            </p>

            <p>
              Here we bake our{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                breads
              </strong>
              , prepare{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                sourdough manaqeesh
              </strong>
              , and{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                develop recipes that connect technique with taste
              </strong>
              . We work with local and imported wheat, natural starters, and
              pure olive oil. Every loaf, pastry, and jar reflects slow
              processes built on attention, patience, and repetition.
            </p>
            <p>
              Our shelves carry flavors such as{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                zaatar
              </strong>
              ,{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                local white cheese
              </strong>
              ,{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                halva
              </strong>
              , and{" "}
              <strong className="text-primary-900 dark:text-primary-100 font-normal italic">
                condiments made with patience and care
              </strong>
              . Each item tells a story about ingredients and about the people
              who shape them into something familiar yet new.
            </p>
            <p>
              Rumi Deli is a place where food is practiced, not produced. The
              craft happens in front of people, with hands that learn by doing.
              It is a space to experience the making itself, to see the dough
              rise, the bread bake, and the shelves fill each morning.
            </p>
            <p>
              Rumi Deli carries the honesty and calm of Rumi Café while standing
              as its own idea. It is where the work happens, where flavor
              develops, and where the everyday act of making becomes something
              worth pausing for.
            </p>

            {/* logo watermark */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 z-0",
                "flex items-center justify-center"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-rumi-deli.svg"
                alt=""
                className={cn(
                  "w-[min(82%,720px)] opacity-10",
                  "object-contain select-none mix-blend-multiply",
                  "mask-[radial-gradient(ellipse_at_center,black_75%,transparent_85%)]"
                )}
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN — IMAGE CLUSTER (2+2 stepped layout) */}
          <motion.figure
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            {/* soft blurred background */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-4 rounded-3xl",
                "bg-white/60 dark:bg-black/25",
                "blur-xl"
              )}
            />

            <div className="relative grid grid-cols-2 gap-4 lg:gap-5 group/image">
              {/* LEFT COLUMN — two stacked */}
              <div className="space-y-4">
                {baseStoryImages.slice(0, 1).map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-3xl border border-primary-100/80 dark:border-white/10 shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={""}
                      width={600}
                      height={900}
                      className={cn(
                        "h-full w-full object-cover",
                        "transition-transform duration-700 ease-out",
                        "group-hover/image:scale-[1.03]"
                      )}
                    />
                  </div>
                ))}
              </div>

              {/* RIGHT COLUMN — two stacked, offset down */}
              <div className="mt-6 space-y-4">
                {baseStoryImages.slice(1, 2).map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-3xl border border-primary-100/80 dark:border-white/10 shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt=""
                      width={600}
                      height={900}
                      className={cn(
                        "h-full w-full object-cover",
                        "transition-transform duration-700 ease-out",
                        "group-hover/image:scale-[1.03]"
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
