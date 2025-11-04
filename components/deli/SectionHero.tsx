import Image from "next/image";
import Link from "next/link";
import ImageHero1 from "../../public/images/image-p-deli-1.webp";
import ImageHero2 from "../../public/images/image-p-deli.webp";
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
              Rumi Deli began inside the kitchen of Rumi Café and grew into a
              space of its own. It carries the same spirit yet follows a
              different rhythm. What started as a place to prepare food for the
              café became a workshop where we test, learn, and make every day.
            </p>

            <p>
              Here we bake our{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
                breads
              </strong>
              , prepare{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
                sourdough manaqeesh
              </strong>
              , and{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
                develop recipes that connect technique with taste
              </strong>
              . We work with local and imported wheat, natural starters, and
              pure olive oil. Every loaf, pastry, and jar reflects slow
              processes built on attention, patience, and repetition.
            </p>
            <p>
              Our shelves carry flavors such as{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
                zaatar
              </strong>
              ,{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
                local white cheese
              </strong>
              ,
              <strong className="text-rumi-900 dark:text-rumi-100">
                halva
              </strong>
              , and{" "}
              <strong className="text-rumi-900 dark:text-rumi-100">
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
            src={ImageHero2}
            alt="Rumi Deli Image - 2"
          />
        </div>
      </div>
    </section>
  );
}
