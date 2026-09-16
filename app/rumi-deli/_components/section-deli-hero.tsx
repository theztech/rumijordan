"use client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function SectionRumiDeliHero() {
  return (
    <section
      className="relative max-md:py-42 md:h-svh flex flex-col items-center text-center justify-center overflow-hidden text-primary-100"
      aria-label="Rumi Deli - Hero Section"
    >
      <div className="container-inner flex flex-col items-center space-y-6 group overflow-hidden">
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 m-0"
        >
          <Image
            src="/images/deli/image-hero-deli.webp"
            alt="Rumi Deli - Hero"
            fill
            priority
            className="object-cover brightness-[0.9] contrast-[1.05] saturate-[2] hue-rotate-[5deg] transition-transform duration-700 ease-out group-hover:scale-102"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/55 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-80 h-full m-0" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative z-10 w-fit rounded-full bg-primary-50 px-3 py-1 mx-auto"
        >
          <p className="text-primary-500 font-bold text-sm">
            From the kitchen of Rumi Café
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-[45px]/[52px] md:text-7xl/[75px] max-w-4xl relative text-center font-berkshire"
        >
          Rumi Deli: from a neighborhood kitchen{" "}
          <span className="block md:inline">to a daily ritual</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-xl max-w-xl relative text-center mx-auto"
        >
          In Jabal Al-Lweibdeh, Amman, Rumi Deli makes breads, sourdough
          manaqeesh, platters, and sandwiches.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex gap-2 relative z-10"
        >
          <Button asChild size={"2xl"} className="uppercase" variant={"static"}>
            <Link href="#our-story">Our Story</Link>
          </Button>
          <Button
            asChild
            size="2xl"
            variant={"static-outline"}
            className="uppercase"
          >
            <Link href="#deli-menu">Explore Our Deli Menu</Link>
          </Button>
        </motion.div>
      </div>
      {/* Only for the sake of active items on the header -- see site-header.tsx */}
      <section id="top-sentinel" aria-hidden="true" className="h-px" />
    </section>
  );
}
