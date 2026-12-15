import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { InteractiveCard } from "@/components/motion/InteractiveCard";

export function PricingGrid({
  compactMobile = false,
}: {
  compactMobile?: boolean;
}) {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
      {pricingTiers.map((tier) => {
        const isRecommended = Boolean(tier.recommended);

        return (
          <StaggerItem
            key={tier.id}
            className={cn(isRecommended ? "order-first md:order-none" : "")}
          >
            <InteractiveCard lift={-6}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-2xl p-6 sm:p-8 transition-shadow duration-300",
                  isRecommended
                    ? "bg-navy-900 text-white shadow-[0_20px_46px_rgba(10,38,68,0.22)] ring-1 ring-navy-800 hover:shadow-[0_26px_54px_rgba(10,38,68,0.28)]"
                    : "border border-border-subtle bg-white text-ink shadow-[0_2px_10px_rgba(10,38,68,0.04)] hover:border-teal-700/30 hover:shadow-[0_16px_34px_rgba(10,38,68,0.09)]"
                )}
              >
                {isRecommended ? (
                  <div className="mb-3 flex justify-center md:justify-start">
                    <Badge variant="berry" className="gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-white/90"
                      />
                      <span>Recommended</span>
                    </Badge>
                  </div>
                ) : null}

                <div>
                  <h3
                    className={cn(
                      "text-xl font-bold tracking-tight",
                      isRecommended ? "text-white" : "text-navy-900"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      isRecommended ? "text-white/75" : "text-ink-muted"
                    )}
                  >
                    {tier.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span
                    className={cn(
                      "text-4xl font-extrabold tracking-tight tabular-nums",
                      isRecommended ? "text-white" : "text-navy-900"
                    )}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={cn(
                      "text-xs sm:text-sm",
                      isRecommended ? "text-white/75" : "text-ink-muted"
                    )}
                  >
                    {tier.billingNote}
                  </span>
                </div>

                {compactMobile ? (
                  <p
                    className={cn(
                      "mt-4 text-sm leading-relaxed sm:hidden",
                      isRecommended ? "text-white/85" : "text-ink-muted"
                    )}
                  >
                    {tier.mobileSummary}
                  </p>
                ) : null}

                <ul
                  className={cn(
                    "mt-6 flex-1 flex-col gap-3",
                    compactMobile ? "hidden sm:flex" : "flex"
                  )}
                >
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0 stroke-[2.25]",
                          isRecommended ? "text-teal-100" : "text-teal-700"
                        )}
                      />
                      <span
                        className={
                          isRecommended ? "text-white/90" : "text-ink-muted"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href={`/contact?package=${encodeURIComponent(tier.slug)}`}
                    className={cn(
                      buttonVariants({
                        variant: isRecommended ? "outline" : "navy",
                        size: "card",
                      }),
                      "w-full",
                      isRecommended ? "border-transparent" : ""
                    )}
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </article>
            </InteractiveCard>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
