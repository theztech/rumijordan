"use client";
import { scrollToSection } from "@/lib/utils";
import Link from "next/link";
import { Button } from "./ui/button";

export default function SectionHero() {
  return (
    <>
      <section className="flex flex-col items-center py-24 md:py-42 text-center text-sm text-white max-md:px-2 bg-[url('/images/image-hero-darken.webp')] bg-cover bg-center relative">
        <div className="flex flex-wrap items-center justify-center gap-1 p-1.5 mt-24 md:mt-28 rounded-full border border-slate-400 text-xs bg-amber-50">
          <p className="text-rumi-500 font-bold text-md">
            10+ Years of Taste &amp; Community
          </p>
        </div>

        <h1 className="font-berkshire text-[45px]/[52px] md:text-7xl/[75px] mt-6 max-w-4xl">
          Mediterranean calm in the heart of the city
        </h1>
        <p className="text-xl mt-4 max-w-xl">
          Since 2013, Rumi has been a Mediterranean-inspired café where Amman
          gathers for good coffee, tea, and connection.
        </p>

        <div className="flex gap-2 mt-8">
          <div className="flex">
            <Button
              onClick={() => scrollToSection("about")}
              className="rounded-full w-full flex items-center font-extrabold uppercase text-md"
              size={"xlg"}
            >
              Our Story
            </Button>
          </div>

          <Link className="" href="/deli">
            <Button
              variant={"outline"}
              className="rounded-full w-full flex items-center font-extrabold uppercase text-md text-slate-700 dark:text-foreground"
              size={"xlg"}
            >
              Rumi Deli
            </Button>
          </Link>
          <button
            onClick={() => scrollToSection("about")}
            className="uppercase hidden cursor-pointer bg-rumi-500 text-rumi-50 hover:bg-rumi-700 text-nowrap px-8 md:px-10 h-12 mr-2 rounded-full font-extrabold transition"
          >
            Our Story
          </button>
          <Link href="/deli">
            <button className="hidden uppercase cursor-pointer bg-white text-slate-800 hover:bg-gray-300 text-nowrap px-8 md:px-10 h-12 mr-2 rounded-full font-extrabold transition">
              Rumi Deli
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}
