import { Clock, MapPin } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./_components/contact-form";
import B2BAlert from "@/components/b2b-alert";
import { BreadcrumbJsonLd } from "@/components/schema/breadcrumb";

export const metadata: Metadata = {
  title: "Contact Us - Rumi Cafe",
  description:
    "Reach out to Rumi Café in Jabal Al Lweibdeh, Amman. Find our location, working hours, and ways to connect with our team and we are happy to reply.",
  keywords: [
    "Rumi Café contact",
    "café Amman contact",
    "Jabal Al Lweibdeh café",
    "Rumi Jordan location",
    "coffee shop Amman",
  ],
  openGraph: {
    title: "Contact Us - Rumi Café",
    description:
      "We are always happy to hear from you. View our location, opening hours, and contact details.",
    url: "/contact",
  },
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <section
        aria-label="Contact Us - Rumi Cafe"
        className="relative max-md:py-32 overflow-hidden bg-background md:py-[120px]"
      >
      <div className="container-inner grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* LEFT — intro + quick info */}
        <div className="flex flex-col justify-center">
          <p className="eyebrow">Get in Touch</p>
          <h1 className="section-heading">
            We’re always happy to hear from you
          </h1>
          <p className="section-description max-w-md">
            Questions, plans, or a friendly hello? Whatever brings you here,
            we’re happy to hear from you. Drop us a message anytime.
          </p>

          {/* quick info block */}
          <div className="mt-8 grid gap-6 grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-medium">
                <MapPin className="h-4 w-4" />
                <span>Visit Us</span>
              </div>
              <div className="text-sm/6 text-muted-foreground">
                Al-Shariaah College St. 14,
                <br />
                Amman, Jordan
                <div className="mt-2">
                  <Link
                    href="https://maps.app.goo.gl/Qx3u2HQVCzZTCm267"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:no-underline"
                  >
                    Open in Google Maps
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-medium">
                <Clock className="h-4 w-4" />
                <span>Hours</span>
              </div>
              <div className="text-sm/6 text-muted-foreground">
                Saturday – Thursday: 7:00 AM – 11:30 PM <br />
                Friday: 7:00 AM – prayer time <br />
                Friday: after Friday’s prayer – 11:30 PM
              </div>
            </div>
          </div>

          <B2BAlert withContactButton={false} />
        </div>

        {/* RIGHT — contact form */}
        <div className="w-full rounded-2xl border border-primary-400/60 dark:border-primary-900/40 bg-primary-100/50 dark:bg-background shadow-md p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
      </section>
    </>
  );
}
