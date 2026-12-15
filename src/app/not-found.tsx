import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/motion/FadeUp";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
};

const recoveryLinks = [
  { label: "Home", href: "/", primary: true },
  { label: "Services", href: "/services", primary: false },
  { label: "Pricing", href: "/pricing", primary: false },
  { label: "Contact", href: "/contact", primary: false },
] as const;

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <FadeUp immediate className="max-w-2xl">
          <p className="text-6xl font-extrabold tracking-tight text-teal-700 sm:text-7xl">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            We cannot find that page
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            The page may have moved. Start from one of these instead.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            {recoveryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({
                    variant: item.primary ? "navy" : "outline-teal",
                    size: "card",
                  }),
                  "sm:min-w-[140px]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
