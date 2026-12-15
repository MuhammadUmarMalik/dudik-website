import type { Metadata } from "next";
import { legalPages } from "@/data/legal";
import { LegalPageView } from "@/components/sections/LegalPageView";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund Policy for Dudik Bookkeeping Solutions LLC.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <LegalPageView content={legalPages["refund-policy"]} />;
}
