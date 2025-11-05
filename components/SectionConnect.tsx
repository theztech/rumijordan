import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Border } from "./Border";
import { SVGBarista } from "./SVGBarista";
import { SVGLine } from "./SVGLine";
import { Button } from "./ui/button";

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
            We’re happy to hear from you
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
              <Button asChild variant={"link"}>
                <Link
                  href="mailto:info@rumijordan.com?subject=Hello%20Rumi"
                  className="text-rumi-500 dark:text-white underline flex items-center"
                  aria-label="Email Rumi at info@rumijordan.com"
                >
                  <Mail />
                  info@rumijordan.com
                </Link>
              </Button>
            </ConnectBox>
            <ConnectBox
              title="Call us directly"
              description="Available during working hours."
            >
              <Button asChild variant={"link"}>
                <Link
                  href="tel:+96264644131"
                  className="text-rumi-500 dark:text-white underline"
                >
                  <Phone />
                  +962 64644131
                </Link>
              </Button>
            </ConnectBox>

            <ConnectBox
              title=" Our location"
              description="Find us on the map below."
            >
              <Button asChild variant={"link"}>
                <Link
                  href="https://maps.app.goo.gl/Qx3u2HQVCzZTCm267"
                  className="text-rumi-500 underline dark:text-white"
                  target="_blank"
                >
                  <MapPin />
                  Al-Shariaah College St. 14, Amman, Jordan
                </Link>
              </Button>
            </ConnectBox>

            <ConnectBox
              title="Opening Hours"
              description="Find our opening hours below."
            >
              <ul className="list-disc list-inside text-sm">
                <li>Saturday - Thursday: 7:00 AM - 11:30 PM</li>
                <li>Friday: 7:00 AM - prayer time</li>
                <li>Friday: after friday&apos;s prayer – 11:30 pm</li>
              </ul>
            </ConnectBox>

            <Border className="lg:col-span-2 dark:invert" />
            <div className="lg:col-span-2 items-center flex flex-col gap-4">
              <p className="text-base md:text-lg text-muted-foreground max-w-prose">
                Questions, feedback, or a kind word — drop us a line anytime.
              </p>
              <Button asChild size={"lg"} className="rounded-full font-bold">
                <Link href="/contact" aria-label="Open our contact form">
                  Use our form
                </Link>
              </Button>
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
