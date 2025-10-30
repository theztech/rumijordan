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
              Rumi Café opened its doors in Jabal Al-Lweibdeh in 2013 with just
              twenty chairs and a simple idea: to create a neighborhood café
              that felt both familiar and intentional. A space where people
              could slow down, enjoy a cup of coffee or tea, and reconnect with
              the city around them.
            </p>

            <p>
              From the beginning, design played a quiet but central role. The
              light, the music, and the balance of materials were all chosen to
              reflect warmth and ease. The aim was never just to serve coffee,
              but to create a rhythm that feels warm, open and naturally
              connected.
            </p>

            <p>
              In 2014, Rumi became part of Darat al-Funun, offering visitors a
              quiet pause between art and history. The following year, in 2015,
              a Rumi café opened inside the{" "}
              <span className="text-amber-700 font-bold relative mx-1">
                Abdul Hameed Shoman Library <SVGLine />
              </span>{" "}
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
              <span className="text-amber-700 font-bold relative mx-1">
                Rumi Deli <SVGLine />
              </span>{" "}
              opened just steps away from the original café, extending the Rumi
              experience into the world of baking and sandwiches made with
              sourdough and locally inspired ingredients.
            </p>

            <p>
              Today, Rumi fits{" "}
              <span className="text-amber-700 font-bold relative mx-1">
                164 chairs <SVGLine />
              </span>{" "}
              but still carries the same spirit it began with. It remains a
              place where mornings begin, afternoons stretch, and evenings
              linger. Its story is written in small gestures: the sound of cups,
              the scent of freshly ground beans, the simple pleasure of flavors
              that stay true over time, and the quiet comfort of familiarity. In
              a changing city, Rumi remains a steady presence, timeless,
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
