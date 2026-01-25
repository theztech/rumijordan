import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MegaphoneIcon } from "lucide-react";
import Link from "next/link";

export default function B2BAlert({
  withContactButton = true,
}: {
  withContactButton?: boolean;
}) {
  return (
    <div className="mt-8 max-w-3xl mx-auto text-left">
      <div className="inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-700 dark:border-primary-200/20 dark:bg-primary-950/60 dark:text-primary-100">
        <MegaphoneIcon className="size-3" />
        B2B Supply
      </div>

      <div className="mt-4 rounded-3xl border border-primary-500/20 bg-linear-to-br from-primary-50 via-white to-primary-100/70 p-6 text-primary-900 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.35)] dark:border-primary-200/10 dark:bg-linear-to-br dark:from-amber-950/40 dark:via-amber-900/30 dark:to-stone-900/40 dark:text-primary-100 md:p-8 shimmer relative">
        <div className="grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:items-center relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="border border-primary-500/20 bg-primary-100 text-primary-900 dark:border-primary-200/10 dark:bg-primary-900/50 dark:text-primary-100"
              >
                Wholesale
              </Badge>
              <Badge
                variant="secondary"
                className="border border-primary-500/20 bg-white text-primary-700 dark:border-primary-200/10 dark:bg-amber-950/50 dark:text-primary-200"
              >
                Recurring delivery
              </Badge>
            </div>

            <h3 className="mt-3 text-2xl font-semibold">
              Bread and cake supply for cafés, offices, and events.
            </h3>
            <p className="mt-2 text-sm text-primary-700 dark:text-primary-200">
              Fresh-baked daily with recurring delivery and wholesale pricing.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            {withContactButton && (
              <Button asChild variant="static" size="lg" className="w-full">
                <Link href="/contact">
                  Contact for wholesale
                  <ArrowRight />
                </Link>
              </Button>
            )}
            <span className="text-xs text-primary-700/80 dark:text-primary-200">
              Custom orders and standing deliveries available.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
