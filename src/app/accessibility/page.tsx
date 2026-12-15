import type { Metadata } from "next";
import { legalPages } from "@/data/legal";
import { LegalPageView } from "@/components/sections/LegalPageView";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility statement for Dudik Bookkeeping Solutions LLC.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return <LegalPageView content={legalPages.accessibility} />;
}
