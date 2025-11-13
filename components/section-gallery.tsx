"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import { SVGLine } from "./svg-line";
import { RumiVideoTile } from "./video-tile";

const galleryItems = [
  { src: "/images/image-pt-7.webp", variant: "portrait" },
  { src: "/images/image-s-1.webp", variant: "square" },
  { src: "/images/image-pt-6.webp", variant: "portrait" },
  { src: "/images/image-s-2.webp", variant: "square" },
  { src: "/images/image-s-3.webp", variant: "square" },
  { src: "/images/image-pt-8.webp", variant: "portrait" },
  { src: "/images/image-pt-9.webp", variant: "portrait" },
  { src: "/images/image-s-4.webp", variant: "square" },
  { src: "/images/image-pt-10.webp", variant: "portrait" },
];

export function SectionGallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className={cn(
        "relative overflow-hidden",
        "bg-primary-100/80 dark:bg-background",
        "border-t border-primary-100/80 dark:border-primary-900"
      )}
    >
      {/* Soft top bleed from Philosophy */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 left-0 right-0 h-32 z-0",
          "bg-linear-to-b from-primary-200/80 via-primary-100/0 to-transparent",
          "dark:from-primary-900/60 dark:via-primary-900/0"
        )}
      />

      <div className="container-inner relative z-10 py-14 md:py-20">
        {/* Header */}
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
          <p className="eyebrow inline-flex items-center justify-center gap-2">
            From The Gallery <SVGLine />
          </p>

          <h2 id="gallery-heading" className="section-heading">
            Moments that tell our story
          </h2>

          <p className="section-description mx-auto">
            Capturing the rhythm of Rumi — morning light, familiar corners, and
            the quiet warmth that lives in our cafés. A glimpse into the
            everyday scenes that make this place feel like home.
          </p>
        </motion.div>

        <RumiVideoTile />

        {/* Masonry gallery below */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.26,
          }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 md:mt-14"
        >
          <div className="columns-2 md:columns-3 gap-4 [column-fill:balance]">
            {galleryItems.map((item, index) => (
              <div key={index} className="mb-4 break-inside-avoid">
                <figure className="group relative overflow-hidden rounded-3xl border border-primary-100/70 bg-primary-50/70 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-primary-800 dark:bg-primary-900/70">
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      item.variant === "portrait" && "aspect-3/4",
                      item.variant === "square" && "aspect-square"
                    )}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 33vw, 50vw"
                    />
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
