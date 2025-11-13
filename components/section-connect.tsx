"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { SVGBarista } from "./svg-barista";
import { SVGLine } from "./svg-line";

export default function SectionConnect() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className={cn(
        "relative overflow-hidden",
        "bg-primary-50/80 dark:bg-background",
        "border-t border-primary-100/80 dark:border-primary-800"
      )}
    >
      <div className="container-inner relative py-16 md:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.1,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl text-center mx-auto"
        >
          <p className="eyebrow inline-flex items-center justify-center gap-2">
            Connect With Us <SVGLine />
          </p>

          <h2 id="connect-heading" className="section-heading">
            We’re happy to hear from you
          </h2>

          <p className="section-description mx-auto">
            Questions, feedback, or a kind word, we’re always glad to hear from
            you. Find our details below or use the form to reach out anytime.
          </p>
        </motion.div>

        {/* Content grid: card + illustration */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.18,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2.2fr)] lg:items-center"
        >
          {/* Info card */}
          <div
            className={cn(
              "rounded-3xl bg-primary-50/70 shadow-sm",
              "dark:border-primary-800 dark:bg-primary-900/70",
              "px-6 py-7 md:px-8 md:py-9",
              "border hover:border-primary transition-colors duration-300",
              "bg-primary-50"
            )}
          >
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {/* Email */}
              <div>
                <h3 className="text-base font-semibold tracking-tight text-primary-900 dark:text-primary-50">
                  Say hello
                </h3>
                <p className="mt-1 text-sm text-primary-700/80 dark:text-primary-200/80">
                  We’ll answer your message as soon as we can.
                </p>

                <div className="mt-3 inline-flex items-center gap-2 text-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-800/80 dark:text-primary-50">
                    <Mail className="h-4 w-4" />
                  </span>
                  <Link
                    href="mailto:info@rumijordan.com"
                    className="underline-offset-2 hover:underline text-primary-800 dark:text-primary-100"
                  >
                    info@rumijordan.com
                  </Link>
                </div>
              </div>

              {/* Phone */}
              <div>
                <h3 className="text-base font-semibold tracking-tight text-primary-900 dark:text-primary-50">
                  Call us directly
                </h3>
                <p className="mt-1 text-sm text-primary-700/80 dark:text-primary-200/80">
                  For quick questions during opening hours.
                </p>

                <div className="mt-3 inline-flex items-center gap-2 text-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-800/80 dark:text-primary-50">
                    <Phone className="h-4 w-4" />
                  </span>
                  <Link
                    href="tel:+96264644131"
                    className="underline-offset-2 hover:underline text-primary-800 dark:text-primary-100"
                  >
                    +962 64644131
                  </Link>
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-base font-semibold tracking-tight text-primary-900 dark:text-primary-50">
                  Visit Rumi
                </h3>
                <p className="mt-1 text-sm text-primary-700/80 dark:text-primary-200/80">
                  Find us here in Jabal Al-Lweibdeh.
                </p>

                <div className="mt-3 inline-flex items-start gap-2 text-sm">
                  <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-800/80 dark:text-primary-50">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <Link
                    href="https://maps.app.goo.gl/Qx3u2HQVCzZTCm267"
                    className="text-primary-800 dark:text-primary-100 underline"
                    target="_blank"
                  >
                    Al-Shariaah College St. 14,
                    <br />
                    Amman, Jordan
                  </Link>
                </div>
              </div>

              {/* Opening hours */}
              <div>
                <h3 className="text-base font-semibold tracking-tight text-primary-900 dark:text-primary-50">
                  Opening hours
                </h3>
                <p className="mt-1 text-sm text-primary-700/80 dark:text-primary-200/80">
                  Drop by whenever it feels right.
                </p>

                <ul className="mt-3 space-y-1.5 text-sm text-primary-800 dark:text-primary-100">
                  <li>Saturday – Thursday: 7:00 AM – 11:30 PM</li>
                  <li>Friday: 7:00 AM – prayer time</li>
                  <li>Friday: after Friday’s prayer – 11:30 PM</li>
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div className="my-7 h-px w-full bg-linear-to-r from-transparent via-primary-200/80 to-transparent dark:via-primary-700/80" />

            {/* CTA row */}
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
              <p className="text-sm md:text-[15px] text-primary-800/90 dark:text-primary-100/80">
                Questions, feedback, or just a hello, we’re always glad to hear
                from you.
              </p>

              <Button asChild className="rounded-full px-6">
                <Link href="/contact">Use our form</Link>
              </Button>
            </div>
          </div>

          {/* Barista illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-52 md:w-64 lg:w-[80%]">
              <SVGBarista />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
