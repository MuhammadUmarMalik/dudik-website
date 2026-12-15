import Link from "next/link";
import { homeBottomCta, innerBottomCta } from "@/data/home";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/motion/FadeUp";

export function CtaBanner({
  variant = "inner",
}: {
  variant?: "home" | "inner";
}) {
  if (variant === "home") {
    return (
      <section className="py-16 sm:py-20">
        <Container>
          <FadeUp>
            <div className="cta-gradient-banner rounded-3xl px-6 py-12 text-center text-white shadow-[0_20px_48px_rgba(7,32,58,0.18)] sm:px-12 sm:py-16">
              <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                {homeBottomCta.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {homeBottomCta.description}
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href={homeBottomCta.primaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  {homeBottomCta.primaryCta.label}
                </Link>
                <Link
                  href={homeBottomCta.secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full border-transparent sm:w-auto"
                  )}
                >
                  {homeBottomCta.secondaryCta.label}
                </Link>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <FadeUp>
          <div className="cta-gradient-banner flex flex-col items-start justify-between gap-6 rounded-3xl px-6 py-10 text-white shadow-[0_18px_40px_rgba(7,32,58,0.14)] sm:px-10 sm:py-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {innerBottomCta.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                {innerBottomCta.description}
              </p>
            </div>
            <Link
              href={innerBottomCta.primaryCta.href}
              className={cn(
                buttonVariants({ variant: "navy", size: "lg" }),
                "w-full shrink-0 md:w-auto"
              )}
            >
              {innerBottomCta.primaryCta.label}
            </Link>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
