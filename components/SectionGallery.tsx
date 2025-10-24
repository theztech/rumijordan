import Image from "next/image";
import { SVGLine } from "./SVGLine";

import Image1 from "../public/image-hero-1.jpg";
import Image2 from "../public/image-rumi-2.jpg";

import ImageP1 from "../public/image-rumi-p-1.jpg";
import ImageP4 from "../public/image-rumi-p-2.jpg";
import ImageP2 from "../public/image-rumi-p-3.jpg";
import ImageP3 from "../public/image-rumi-p-4.jpg";

export default function SectionGallery() {
  return (
    <section className="bg-white dark:bg-gray-900" id="gallery">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:py-16 lg:px-6">
        <div className="section-header max-w-xl">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            From the gallery
            <SVGLine />
          </span>
          <h2 className="mb-6 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Moments that tell our story
          </h2>
          <p className="mb-4 text-lg text-gray-500 dark:text-gray-400">
            Capturing the warmth of our cafés — the light, the laughter, and the
            calm that defines each moment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16">
          {/* The style square - and 2 portraits */}
          <div>
            <Image src={Image1} alt="TODO" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP2} alt="" />
          </div>

          {/* The style square - and 2 portraits */}
          <div>
            <Image src={Image2} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP3} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP4} alt="" />
          </div>

          {/* The style square - and 2 portraits */}

          <div>
            <Image src={Image1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP3} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP1} alt="" />
          </div>

          {/* The style square - and 2 portraits */}
          <div>
            <Image src={Image1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP4} alt="" />
          </div>

          {/* The style square - and 2 portraits */}
          <div>
            <Image src={Image1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageP2} alt="" />
          </div>

          {/* End with two squares */}
          <div>
            <Image src={Image1} alt="" />
          </div>
          <div>
            <Image src={Image1} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
