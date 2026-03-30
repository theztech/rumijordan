import { BreadcrumbJsonLd } from "@/components/schema/breadcrumb";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const jobsUrl =
  "https://hunt.kayanhr.com/CareerSite/Index/YUNoMVZuNWxXa24xRXksY2xkaGVVUmhXV3BGWkZWdWQxQjBZbFJQYWtGRFVUMDk%3D";

export const metadata: Metadata = {
  title: "Jobs",
  description:
    "Explore career opportunities at Rumi Cafe and learn more about Jahangir Restaurant Management and Operation Company before continuing to our hiring platform.",
  keywords: [
    "Rumi Cafe jobs",
    "Rumi Cafe careers",
    "jobs in Amman cafe",
    "hospitality jobs Jordan",
  ],
  openGraph: {
    title: "Jobs - Rumi Cafe",
    description:
      "Join the team at Rumi Cafe. View current opportunities on our hiring platform.",
    url: "/jobs",
  },
  alternates: { canonical: "/jobs" },
};

export default function JobsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Jobs", href: "/jobs" },
        ]}
      />
      <section className="relative overflow-hidden bg-background pb-20 pt-40 md:pb-[120px] md:pt-[172px]">
        <div
          className="absolute inset-0 bg-dotted opacity-40 dark:opacity-10"
          aria-hidden="true"
        />
        <div
          className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-200/30 blur-3xl dark:bg-primary-700/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-primary-100/70 to-transparent dark:from-primary-950/40"
          aria-hidden="true"
        />

        <div className="container-inner relative">
          <div className="mx-auto max-w-5xl space-y-8">
            <div className="rounded-[2rem] border border-primary-300/60 bg-card/85 p-8 text-center shadow-xl shadow-primary-900/5 backdrop-blur-sm dark:border-primary-700/40 dark:bg-[#24170f]/88 dark:shadow-black/25 md:p-12">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-300/12 dark:text-primary-100">
                <BriefcaseBusiness className="h-7 w-7" />
              </div>

              <p className="eyebrow">Careers</p>
              <h1 className="section-heading">Come Work With Us</h1>
              <p className="section-description mx-auto max-w-3xl">
                Jahangir Restaurant Management and Operation Company was
                established in 2011 and is a leading Jordanian company in the
                food and beverage sector. The company is distinguished by its
                innovation and high-quality services, aiming to provide an
                exceptional dining experience for its customers while focusing
                on developing the work environment and supporting young
                Jordanians through training and qualification opportunities.
              </p>
              <p className="section-description mx-auto max-w-3xl">
                Jahangir owns Oliva Pizza &amp; Pasta, Rumi Cafe, Bahi, and our
                own Central Kitchen.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="group min-w-56">
                  <Link
                    href={jobsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <span>View Open Positions</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-w-56 border-primary-300/80 bg-background/60 dark:border-primary-600/50 dark:bg-primary-950/20 dark:hover:bg-primary-900/30"
                >
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Applications are handled on our external hiring platform and
                will open in a new tab.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1.75rem] border border-primary-200/70 bg-primary-50/70 p-7 shadow-lg shadow-primary-900/5 dark:border-primary-700/35 dark:bg-[#20150f]/82 dark:shadow-black/20 md:p-8">
                <p className="eyebrow">Our Culture</p>
                <h2 className="section-heading text-3xl md:text-4xl">
                  The Work Place &amp; People
                </h2>
                <p className="section-description max-w-none">
                  With a team of dedicated individuals, Jahangir&apos;s success
                  is powered by its people. The company invests heavily in
                  training, providing an average of 200 hours of hands-on
                  experience for every new hire. By fostering a collaborative
                  and growth-oriented environment, Jahangir ensures its
                  employees thrive while contributing to its mission.
                </p>
                <p className="section-description max-w-none">
                  Each person brings something special to the table, from our
                  kitchen staff to our operations managers to our community
                  engagement champions. Together, we work seamlessly to ensure
                  that every experience is extraordinary.
                </p>
                <p className="section-description max-w-none">
                  And with a team that&apos;s 100% Jordanian, we&apos;re proud
                  to support local talent, creating opportunities and building a
                  workforce that reflects the spirit of our country.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-primary-300/60 bg-card/85 p-7 shadow-lg shadow-primary-900/5 dark:border-primary-700/35 dark:bg-[#261912]/84 dark:shadow-black/20 md:p-8">
                <p className="eyebrow">Why Join</p>
                <h2 className="section-heading text-3xl md:text-4xl">
                  A place to grow
                </h2>
                <div className="mt-6 grid gap-4 text-left">
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Training
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Around 200 hours of practical, hands-on experience for
                      each new hire.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Team
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      A collaborative environment shaped by people across
                      kitchen, operations, and community.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Local Impact
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      A proudly 100% Jordanian team creating opportunities and
                      supporting local talent.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
