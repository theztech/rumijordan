import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SVGIllustration from "../public/svg-half-bread.svg";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center py-24 md:py-48 text-center max-md:px-2 relative">
      <Image
        src={SVGIllustration}
        alt="not-found-page-illustration"
        className="w-75"
      />
      <h1 className="mt-8 text-5xl font-bold font-berkshire">
        {" "}
        404 Not Found{" "}
      </h1>
      <p className="text-slate-700 dark:text-rumi-50 mt-8 max-w-xl text-lg">
        Oops! Looks like this page has wandered off or no longer exists.
      </p>
      <p className="text-slate-700 dark:text-rumi-50 max-w-xl text-lg">
        No worries — you can still use the menu above or the buttons below to
        get back on track.
      </p>

      <div className="flex space-x-4 mt-8 items-center font-bold">
        <Link href="/">
          <Button size={"lg"} className="font-bold rounded-full">
            Return Home
          </Button>
        </Link>
        <Link href="/menu">
          <Button variant={"outline"} className="rounded-full">
            {" "}
            Explore Our Menu <ArrowRight />
          </Button>
        </Link>
      </div>
    </section>
  );
}
