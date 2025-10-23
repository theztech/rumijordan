import Image from "next/image";
import Link from "next/link";
import svgContact from "../public/barista-rumi.svg";
import { SVGLine } from "./SVGLine";

export default function SectionConnect() {
  return (
    <section className=" bg-white dark:bg-gray-900" id="connect">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:py-16 lg:px-6 lg:grid lg:grid-cols-3">
        {/* First Column */}
        <div className="lg:col-span-2">
          <span className="relative font-berkshire">
            Get In Touch <SVGLine />
          </span>
          <h2 className="mb-6 text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Let’s stay connected
          </h2>
          <p className="mb-4 text-lg text-gray-500 dark:text-gray-400">
            We’re always glad to hear from those who share our love for calm
            spaces, good coffee, and genuine moments.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:col-span-2 mt-8">
            {/* Contact Info Box */}
            <div className="sm:max-w-sm p-8 bg-rumi-50  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
              <h5 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                Say hello
              </h5>

              <p className="mb-3 font-normal text-md text-gray-500 dark:text-gray-400">
                Our team can respond in real time.
              </p>
              <a
                href="mailto:info@rumijordan.com"
                className="text-rumi-500  underline"
              >
                info@rumijordan.com
              </a>
            </div>

            <div className="sm:max-w-sm p-8 bg-rumi-50  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
              <h5 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                Call us directly
              </h5>

              <p className="mb-3 font-normal text-md text-gray-500 dark:text-gray-400 ">
                Available during working hours.
              </p>
              <a href="tel:+96264644131" className="text-rumi-500  underline">
                +96264644131
              </a>
            </div>

            <div className="sm:max-w-sm p-8 bg-rumi-50  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
              <h5 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                Rumi Cafe and Deli
              </h5>

              <p className="mb-3 font-normal text-md text-gray-500 dark:text-gray-400">
                Find us on the map below.
              </p>
              <Link
                href="https://maps.app.goo.gl/Qx3u2HQVCzZTCm267"
                className="text-rumi-500  underline"
                target="_blank"
              >
                Al-Shariaah College St. 14, Amman, Jordan
              </Link>
            </div>
            <div className="sm:max-w-sm p-8 bg-rumi-50  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
              <h5 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                Opening Hours
              </h5>

              <p className="mb-3 font-normal text-md text-gray-500 dark:text-gray-400">
                Find our opening hours below.
              </p>
              <ul className="list-disc list-inside text-sm">
                <li>Saturday - Thursday: 7:00 AM - 11:30 PM</li>
                <li>Friday: 7:00 AM - 1:00 PM</li>
                <li>Friday: 1:30 PM - 11:30 PM</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Second Column */}
        <div className="self-end">
          <Image
            src={svgContact}
            className="max-w-full mx-auto"
            alt="Rumi's Barista Illustration"
          />
        </div>
      </div>
    </section>
  );
}
