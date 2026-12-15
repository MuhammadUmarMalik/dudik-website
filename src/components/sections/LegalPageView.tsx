import Link from "next/link";
import type { LegalPageContent } from "@/data/legal";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/motion/FadeUp";

export function LegalPageView({ content }: { content: LegalPageContent }) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <FadeUp immediate className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal-700">
            LEGAL &amp; POLICIES
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-2 text-xs font-medium text-ink-muted">
            {content.updatedAt}
          </p>

          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            {content.intro}
          </p>

          <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-border-subtle bg-white p-6 sm:p-8">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold tracking-tight text-navy-900">
                  {section.heading}
                </h2>
                <div className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/contact"
              className="text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              Have a question? Contact Kim Dudik
            </Link>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
