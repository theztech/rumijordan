import { Armchair, Coffee, HeartHandshake, TreePalm } from "lucide-react";
import Image from "next/image";
import Image3 from "../public/image-rumi-p-1.jpg";
import { SVGLine } from "./SVGLine";

export default function SectionPhilosophy() {
  return (
    <section className=" dark:bg-gray-900 dotted-bg" id="philosophy">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
        <div className="mt-8 max-lg:hidden">
          <Image className="w-full rounded-lg" src={Image3} alt="TODO" />
        </div>

        <div className="font-light sm:text-lg dark:text-gray-400">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Our Philosophy
            <SVGLine />
          </span>
          <h2 className="mb-6 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Designed for the art of slowing down
          </h2>
          <p className="mb-4 text-lg font-normal text-gray-500 dark:text-gray-400">
            From Amman’s streets to your cup, Rumi reflects thoughtful design,
            honest craft, and a love for everyday beauty.
          </p>
          <div className="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8 md:space-y-0 mt-8">
            <div className="border px-4 py-4 rounded-2xl">
              <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-rumi-200 lg:h-12 lg:w-12 ">
                <Coffee className="text-rumi-800" />
              </div>
              <h3 className="mb-2 text-2xl  font-bold dark:text-white">
                Craft
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
                Every cup is prepared with care, using quality beans and honest
                methods.
              </p>
            </div>
            <div className="border px-4 py-4 rounded-2xl">
              <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-rumi-200 lg:h-12 lg:w-12 ">
                <Armchair className="text-rumi-800" />
              </div>
              <h3 className="mb-2 text-2xl  font-bold dark:text-white">
                Space
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
                Our interiors are thoughtfully designed — natural light,
                textures, and quiet corners that invite you to linger.
              </p>
            </div>
            <div className="border px-4 py-4 rounded-2xl">
              <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-rumi-200 lg:h-12 lg:w-12 ">
                <HeartHandshake className="text-rumi-800" />
              </div>
              <h3 className="mb-2 text-2xl  font-bold dark:text-white">
                Community
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
                Our spaces are designed for people — to meet, talk, and share
                daily moments.
              </p>
            </div>
            <div className="border px-4 py-4 rounded-2xl">
              <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-rumi-200 lg:h-12 lg:w-12 ">
                <TreePalm className="text-rumi-800" />
              </div>
              <h3 className="mb-2 text-2xl  font-bold dark:text-white">Calm</h3>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
                Simplicity guides everything we do, from the light to the music
                in the room.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
