import { Armchair, Coffee, HeartHandshake, TreePalm } from "lucide-react";
import Image from "next/image";
import ImagePortrait from "../public/images/image-rumi-p-p.webp";
import { SVGLine } from "./SVGLine";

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

export default function SectionPhilosophy() {
  return (
    <section className=" dark:bg-gray-900 dotted-bg" id="philosophy">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
        <div className="mt-8 max-lg:hidden">
          <Image
            className="w-full rounded-lg"
            src={ImagePortrait}
            alt="Rumi Interior Counter"
          />
        </div>

        <div className="sm:text-lg dark:text-gray-400">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Our Philosophy
            <SVGLine />
          </span>
          <h2 className="mb-6 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Designed for the art of being present
          </h2>
          <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
            Born in Jabal Al-Lweibdeh and shaped by a Mediterranean rhythm, Rumi
            is a reflection of thoughtful design, sincere craft, and a belief
            that beauty lives in the everyday.
          </p>
          <div className="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8 md:space-y-0 mt-8">
            {philosophies.map((item) => {
              return (
                <div className="border px-4 py-4 rounded-2xl" key={item.label}>
                  <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-rumi-200 lg:h-12 lg:w-12 ">
                    <item.icon className="text-rumi-800" />
                  </div>
                  <h3 className="mb-2 text-2xl  font-bold dark:text-white">
                    {item.label}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
