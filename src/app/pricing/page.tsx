import type { Metadata } from "next";
import {
  addOnServices,
  pricingCopy,
  pricingFaqData,
} from "@/data/pricing";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { PricingGrid } from "@/components/sections/PricingGrid";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, flat-rate monthly bookkeeping packages starting at $150/month with no hourly billing and no long-term contracts.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
        <Container>
          <FadeUp immediate>
            <SectionHeader
              eyebrow={pricingCopy.pageEyebrow}
              title={pricingCopy.pageTitle}
              subtitle={pricingCopy.pageSubtitle}
              align="left"
              headingAs="h1"
            />
          </FadeUp>
        </Container>
      </section>

       <section className="pb-14 sm:pb-18">
         <Container>
           <PricingGrid />

           <dl className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-border-subtle bg-surface-muted/50 p-6 text-sm text-ink-muted sm:grid-cols-2 sm:p-7">
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Most clients pay $150–$700 per month</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Catch-up projects typically $200–$800 total</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>50% deposit may be required for catch-up</span>
             </div>
             <div className="flex items-start gap-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>Monthly in advance by ACH or card</span>
             </div>
             <div className="flex items-start gap-2 sm:col-span-2">
               <span className="shrink-0 text-teal-700">•</span>
               <span>No long-term contracts — cancel with 30 days written notice</span>
             </div>
           </dl>
         </Container>
       </section>

      <section className="border-t border-border-subtle/70 bg-white py-14 sm:py-18">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={addOnServices.eyebrow}
              title={addOnServices.title}
              align="left"
            />
          </FadeUp>

          <StaggerGroup className="mt-8 flex flex-col gap-3">
            {addOnServices.items.map((addon) => (
              <StaggerItem key={addon.id}>
                <div className="flex flex-col justify-between gap-2 rounded-xl border border-border-subtle bg-canvas/70 px-5 py-4 transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-teal-700/30 hover:bg-white hover:shadow-[0_6px_18px_rgba(10,38,68,0.05)] sm:flex-row sm:items-center">
                  <span className="text-sm sm:text-base font-bold text-navy-900">
                    {addon.name}
                  </span>
                  <span className="text-sm font-semibold text-teal-700 tabular-nums">
                    {addon.price}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="border-t border-border-subtle/70 py-14 sm:py-18">
        <Container>
          <FadeUp>
            <SectionHeader
              eyebrow={pricingFaqData.eyebrow}
              title={pricingFaqData.title}
              align="left"
            />
          </FadeUp>

          <FadeUp delay={0.08} className="mt-8 [&>div]:mx-0 [&>div]:max-w-none">
            <FaqAccordion items={pricingFaqData.items} />
          </FadeUp>
        </Container>
      </section>

      <CtaBanner variant="inner" />
    </>
  );
}
