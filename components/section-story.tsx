"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SVGLine } from "./svg-line";
import { cn } from "@/lib/utils";

const baseStoryImages = [
  {
    src: "/images/image-pt-1.webp",
    alt: "Rumi Café — quiet corner in Jabal Al-Lweibdeh.",
  },
  {
    src: "/images/image-pt-2.webp",
    alt: "Warm gathering inside Rumi Café.",
  },
  {
    src: "/images/image-pt-3.webp",
    alt: "Street-side view near Rumi Café.",
  },
  {
    src: "/images/image-pt-4.webp",
    alt: "Another daily moment at Rumi Café.",
  },
];

const shuffledStoryImages = [...baseStoryImages].sort(
  () => Math.random() - 0.5
);

export function SectionOurStory() {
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
      <div className="container-inner relative py-16 md:py-24">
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
            From one street in Amman to a tradition across the city
          </h2>

          <p className="section-description mx-auto">
            What began with twenty chairs in Jabal Al-Lweibdeh grew into a
            rhythm that shaped how Amman gathers — a story of light, warmth, and
            quiet presence.
          </p>
        </motion.div>

        {/* layout */}
        <div
          className={cn(
            "mt-12 max-w-6xl mx-auto",
            "grid gap-12",
            "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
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
              Rumi Café opened its doors in{" "}
              <strong className="text-amber-700 font-bold relative mx-1">
                Jabal Al-Lweibdeh <SVGLine />
              </strong>{" "}
              in 2013 with just twenty chairs and a simple idea: to create a
              neighborhood café that felt both familiar and intentional. A space
              where people could slow down, enjoy a cup of coffee or tea, and
              reconnect with the city around them.
            </p>

            <p>
              From the beginning, design played a quiet but central role. The
              light, the music, and the balance of materials were all chosen to
              reflect warmth and ease. The aim was never just to serve coffee,
              but to create a rhythm that feels warm, open, and naturally
              connected.
            </p>

            <p>
              In 2014, Rumi became part of Darat al-Funun, offering visitors a
              quiet pause between art and history. The following year, in 2015,
              a Rumi café opened inside the{" "}
              <strong className="text-amber-700 font-bold relative mx-1">
                Abdul Hameed Shoman Library <SVGLine />
              </strong>
              , giving readers and researchers a calm space for tea, coffee, and
              reflection. Rumi at the library remains open today, carrying the
              same sense of presence and ease that has defined Rumi from the
              beginning.
            </p>

            <p>
              Back in Jabal Al-Lweibdeh, Rumi continued to evolve, growing
              slowly and thoughtfully with the city around it. The first
              expansion in 2016 opened the café to more light and life while
              keeping the same quiet rhythm that shaped its beginnings. Further
              growth in 2021, 2022, and 2024 reflected a city that had made Rumi
              part of its daily language, a place where ideas, friendships, and
              mornings often began.
            </p>

            <p>
              By then, Rumi had become more than a café. It had shaped a way of
              gathering, a sense of ease that many now associate with Amman
              itself. The chairs multiplied, the corners changed, the menu
              expanded but the spirit remained the same: familiar, open, and
              attentive to detail.
            </p>

            <p>
              In 2025,{" "}
              <strong className="text-amber-700 font-bold relative mx-1">
                Rumi Deli <SVGLine />
              </strong>{" "}
              opened just steps away from the original café, extending the Rumi
              experience into the world of baking and sandwiches made with
              sourdough and locally inspired ingredients.
            </p>

            <p>
              Today, Rumi fits{" "}
              <strong className="text-amber-700 font-bold relative mx-1">
                164 chairs <SVGLine />
              </strong>{" "}
              but still carries the same spirit it began with. It remains a
              place where mornings begin, afternoons stretch, and evenings
              linger. Its story is written in small gestures: the sound of cups,
              the scent of freshly ground beans, the simple pleasure of flavors
              that stay true over time, and the quiet comfort of familiarity. In
              a changing city, Rumi remains a steady presence, timeless,
              thoughtful, and unmistakably Amman.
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
                src="/logo-rumi.svg"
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
                {shuffledStoryImages.slice(0, 2).map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-3xl border border-primary-100/80 dark:border-white/10 shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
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
                {shuffledStoryImages.slice(2, 4).map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-3xl border border-primary-100/80 dark:border-white/10 shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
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
