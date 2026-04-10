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
    "Join the teams behind Oliva, Rumi Cafe & Deli, Bahi, and our Central Kitchen, then continue to our hiring platform to explore open positions.",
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
                Join the teams behind Oliva, Rumi Cafe &amp; Deli, Bahi, and our
                Central Kitchen, spaces shaped by care, consistency, and
                attention to detail.
              </p>
              <p className="section-description mx-auto max-w-3xl">
                At Jahangir, we focus on the people behind the experience. We
                create a work environment where individuals can learn, grow, and
                take pride in what they do every day.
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
              <div className="flex flex-col justify-center rounded-[1.75rem] border border-primary-200/70 bg-primary-50/70 p-7 shadow-lg shadow-primary-900/5 dark:border-primary-700/35 dark:bg-[#20150f]/82 dark:shadow-black/20 md:p-8">
                <p className="eyebrow">Why Join Jahangir</p>
                <h2 className="section-heading text-3xl md:text-4xl">
                  Built around people
                </h2>
                <p className="section-description max-w-none">
                  We care about the people behind the experience. Across every
                  role and every brand, the work is shaped by support,
                  consistency, and steady growth.
                </p>
                <p className="section-description max-w-none">
                  The goal is simple: create an environment where people can
                  learn, contribute, and take real pride in what they do every
                  day.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-primary-300/60 bg-card/85 p-7 shadow-lg shadow-primary-900/5 dark:border-primary-700/35 dark:bg-[#261912]/84 dark:shadow-black/20 md:p-8">
                <p className="eyebrow">What You&apos;ll Find</p>
                <h2 className="section-heading text-3xl md:text-4xl">
                  A place to grow
                </h2>
                <div className="mt-6 grid gap-4 text-left">
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Day One
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Hands-on experience from day one.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Development
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Real training and development opportunities.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Teamwork
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      A supportive, team-driven environment.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Growth
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Opportunities to grow within the company.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-primary-200/70 bg-background/80 p-4 dark:border-primary-700/30 dark:bg-primary-950/28">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-300">
                      Meaning
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Work that is visible, valued, and meaningful.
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
