import Image from "next/image";
import Link from "next/link";
import ImageHero1 from "../../public/deli/image-hero-1.jpg";
import ImageHero3 from "../../public/deli/image-hero-5.jpg";
import { SVGLine } from "../SVGLine";
import { Button } from "../ui/button";

export default function SectionHeroDeli() {
  return (
    <section className="bg-rumi-50 dark:bg-gray-900 pt-24" id="about-deli">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
        <div className="sm:text-lg dark:text-gray-400">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Rumi Deli
            <SVGLine />
          </span>
          <h1 className="mb-4 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            From a neighborhood kitchen to a daily ritual
          </h1>
          <div className="flex flex-col gap-4">
            <p>
              Rumi Deli grew out of the same spirit that shaped Rumi Café — a
              love for simple food, honest ingredients, and the quiet joy of
              sharing a meal. What began as a small extension of our kitchen
              became a space where platters, sandwiches, and freshly baked bread
              tell their own story of care and craft.
            </p>

            <p>
              From the first loaf to the last detail, every part of Rumi Deli
              was made to feel familiar yet refined. The design, the aromas, and
              the gentle rhythm of the place reflect what we value most —
              warmth, sincerity, and the beauty of good food done well.
            </p>
          </div>

          <Link href="#deli-menu">
            <Button className="font-bold rounded-full mt-8" size={"lg"}>
              {" "}
              Explore Our Deli Menu{" "}
            </Button>
          </Link>
        </div>
        {/* Second Column */}
        <div className="grid grid-cols-2 gap-2 mt-8">
          <Image
            className="w-full rounded-lg"
            src={ImageHero1}
            alt="Rumi Deli Image - 1"
          />
          <Image
            className="mt-4 w-full lg:mt-10 rounded-lg"
            src={ImageHero3}
            alt="Rumi Deli Image - 2"
          />
        </div>
      </div>
    </section>
  );
}
