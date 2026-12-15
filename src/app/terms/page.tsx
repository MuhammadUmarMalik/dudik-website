import type { Metadata } from "next";
import { legalPages } from "@/data/legal";
import { LegalPageView } from "@/components/sections/LegalPageView";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Dudik Bookkeeping Solutions LLC.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPageView content={legalPages.terms} />;
}
