import Image from "next/image";
import { SVGLine } from "./SVGLine";

import ImageGallery1 from "../public/images/g-1.webp";
import ImageGallery2 from "../public/images/g-4.webp";
import ImageGallery3 from "../public/images/g-3.webp";
import ImageGallery4 from "../public/images/g-2.webp";
import ImageGallery5 from "../public/images/g-5.webp";

import ImageGalleryP1 from "../public/images/g-p-1.webp";
import ImageGalleryP2 from "../public/images/g-p-2.webp";
import ImageGalleryP3 from "../public/images/g-p-3.webp";
import ImageGalleryP4 from "../public/images/g-p-4.webp";
import ImageGalleryP5 from "../public/images/g-p-5.webp";

export default function SectionGallery() {
  return (
    <section className="bg-white dark:bg-gray-900" id="gallery">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:py-16 lg:px-6">
        <div className="section-header max-w-xl">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            From The Gallery
            <SVGLine />
          </span>
          <h2 className="mb-6 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Moments that tell our story
          </h2>
          <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
            Capturing the warmth of our cafés — the light, the laughter, and the
            calm that defines each moment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16">
          {/* The style square - and 2 portraits */}
          <div>
            <Image src={ImageGallery1} alt="TODO" />
          </div>
          <div className="row-span-2">
            <Image src={ImageGalleryP1} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageGalleryP2} alt="" />
          </div>

          {/* The style square - and 2 portraits */}
          <div>
            <Image src={ImageGallery2} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageGalleryP3} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageGalleryP4} alt="" />
          </div>

          {/* The style square - and 2 portraits */}

          <div>
            <Image src={ImageGallery3} alt="" />
          </div>
          <div className="row-span-2">
            <Image src={ImageGalleryP5} alt="" />
          </div>

          {/* End with two squares */}
          <div>
            <Image src={ImageGallery4} alt="" />
          </div>
          <div>
            <Image src={ImageGallery5} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
