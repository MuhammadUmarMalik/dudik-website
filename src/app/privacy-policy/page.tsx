import type { Metadata } from "next";
import { legalPages } from "@/data/legal";
import { LegalPageView } from "@/components/sections/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Dudik Bookkeeping Solutions LLC.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPageView content={legalPages["privacy-policy"]} />;
}
