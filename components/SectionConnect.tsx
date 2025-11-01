import Link from "next/link";
import { SVGBarista } from "./SVGBarista";
import { SVGLine } from "./SVGLine";
import { AtSign, Mail } from "lucide-react";

type ConnectBox = React.ComponentProps<"div"> & {
  title: string;
  description: string;
};

function ConnectBox({ title, description, children }: ConnectBox) {
  return (
    <div className="dark:text-rumi-50">
      <h5 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
        {title}
      </h5>
      <p className="text-slate-700 dark:text-rumi-100 mb-2">{description}</p>
      {children}
    </div>
  );
}

export default function SectionConnect() {
  return (
    <section className=" bg-white dark:bg-gray-900" id="connect">
      <div className="gap-16 items-center py-8 px-4 mx-auto max-w-7xl lg:py-16 lg:px-6 lg:grid lg:grid-cols-3">
        {/* First Column */}
        <div className="lg:col-span-2">
          <span className="relative pr-1 font-berkshire text-2xl dark:text-rumi-50">
            Get In Touch <SVGLine />
          </span>
          <h2 className="mb-6 text-4xl md:text-5xl tracking-tight font-extrabold text-gray-900 dark:text-white mt-4">
            Let’s stay connected
          </h2>
          <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
            We’re always glad to hear from those who share our love for calm
            spaces, good coffee, and genuine moments.
          </p>

          <div className="mt-8 grid lg:grid-cols-2 gap-x-4 gap-y-12 border hover:border-primary transition-colors duration-300 py-6 px-6 rounded-2xl">
            <ConnectBox
              title="Say hello"
              description="Our team can respond in real time."
            >
              <Link
                href="mailto:info@rumijordan.com"
                className="text-rumi-500 dark:text-white underline flex items-center"
              >
                info@rumijordan.com
              </Link>
            </ConnectBox>

            <ConnectBox
              title="Call us directly"
              description="Available during working hours."
            >
              <Link
                href="tel:+96264644131"
                className="text-rumi-500 dark:text-white underline"
              >
                +962 64644131
              </Link>
            </ConnectBox>

            <ConnectBox
              title=" Our location"
              description="Find us on the map below."
            >
              <Link
                href="https://maps.app.goo.gl/Qx3u2HQVCzZTCm267"
                className="text-rumi-500 underline dark:text-white"
                target="_blank"
              >
                Al-Shariaah College St. 14, Amman, Jordan
              </Link>
            </ConnectBox>

            <ConnectBox
              title="Opening Hours"
              description="Find our opening hours below."
            >
              <ul className="list-disc list-inside text-sm">
                <li>Saturday - Thursday: 7:00 AM - 11:30 PM</li>
                <li>Friday: 7:00 AM - 1:00 PM</li>
                <li>Friday: 1:30 PM - 11:30 PM</li>
              </ul>
            </ConnectBox>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:col-span-2 mt-8 hidden">
            {/* Contact Info Box */}
            <div className="sm:max-w-sm p-8 border dotted-bg  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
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

            <div className="sm:max-w-sm p-8 border dotted-bg  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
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

            <div className="sm:max-w-sm p-8 border dotted-bg  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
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
            <div className="sm:max-w-sm p-8 border dotted-bg  dark:bg-gray-900 dark:border-gray-700 rounded-2xl">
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
        <div className="lg:self-end w-full">
          <div className="max-w-[50%] lg:max-w-full mx-auto">
            <SVGBarista />
          </div>
        </div>
      </div>
    </section>
  );
}
