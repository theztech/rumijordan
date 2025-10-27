import Image from "next/image";
import Image3 from "../public/image-rumi-p-1.jpg";
import Image6 from "../public/image-rumi-p-2.jpg";
import Image4 from "../public/image-rumi-p-3.jpg";
import Image5 from "../public/image-rumi-p-4.jpg";
import { SVGLine } from "./SVGLine";

export default function SectionAbout() {
  return (
    <section className="bg-rumi-50 dark:bg-gray-900" id="about">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
        <div className="sm:text-lg dark:text-gray-400">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Our Story
            <SVGLine />
          </span>
          <h2 className="mb-4 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            From one street in Amman to a city tradition.
          </h2>
          <div className="flex flex-col gap-4">
            <p>
              Rumi Café opened its doors in Jabal Al Lweibdeh in 2013 with a
              simple idea: to create a neighborhood café that felt both familiar
              and intentional. A space where people could slow down, enjoy a cup
              of coffee or tea, and reconnect with the city around them.
            </p>

            <p>
              From the beginning, design played a quiet yet central role. The
              light, the music, and the balance of materials were all chosen to
              reflect warmth and ease. The goal was never just to serve coffee
              but to create a rhythm that invites calm and conversation in equal
              measure.
            </p>

            <p>
              Over the years, Rumi grew beyond its first home. Through{" "}
              <span className="text-amber-700 font-bold relative">
                Rumi Deli <SVGLine />{" "}
              </span>
              and other corners of the city, each space carries the same spirit:{" "}
              Mediterranean inspiration, honest flavors, and a genuine sense of
              community that continues to shape Amman’s café culture.
            </p>

            <p>
              Today, Rumi stands as part of the city’s everyday life, a place
              where mornings begin, afternoons stretch, and evenings linger. Its
              story is written in small gestures: the sound of cups, the scent
              of freshly ground beans , and the quiet comfort of familiarity. In
              a changing city, Rumi remains a steady presence — timeless,
              thoughtful, and unmistakably Amman.
            </p>
          </div>
        </div>
        {/* Second Column */}
        <div className="grid grid-cols-2 gap-2 mt-8">
          <Image
            className="w-full rounded-lg"
            src={Image3}
            alt="office content 1"
          />
          <Image
            className="mt-4 w-full lg:mt-10 rounded-lg"
            src={Image4}
            alt="office content 2"
          />
          <Image
            className="-mt-4 w-full lg:-mt-10 rounded-lg"
            src={Image5}
            alt="office content 2"
          />
          <Image
            className="w-full rounded-lg"
            src={Image6}
            alt="office content 2"
          />
        </div>
      </div>
    </section>
  );
}
