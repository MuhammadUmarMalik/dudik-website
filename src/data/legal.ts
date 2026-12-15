export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPageContent {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

export const legalPages: Record<
  "privacy-policy" | "refund-policy" | "terms" | "accessibility",
  LegalPageContent
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    updatedAt: "Last updated: 2026",
    intro:
      "Dudik Bookkeeping Solutions LLC respects your privacy and handles inquiry information responsibly.",
    sections: [
      {
        heading: "Information We Collect",
        body: [
          "When you submit a quote or contact form on this website, we collect the name, email address, phone number, and message details you choose to share.",
        ],
      },
      {
        heading: "How We Use Information",
        body: [
          "We use your contact details solely to respond to your inquiry, schedule a consultation, and provide requested bookkeeping information. We do not sell or rent your personal information to third parties.",
        ],
      },
      {
        heading: "Contact & Requests",
        body: [
          "To update or request deletion of information you submitted through this site, email info@dudikbookkeepingsolutions.com.",
        ],
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    updatedAt: "Last updated: 2026",
    intro:
      "Dudik Bookkeeping Solutions LLC provides transparent flat-rate monthly packages and scoped clean-up work with no long-term contracts.",
    sections: [
      {
        heading: "No Long-Term Contracts",
        body: [
          "Monthly bookkeeping packages operate without long-term lock-in contracts. You may request to pause or cancel future billing cycles prior to the next billing date.",
        ],
      },
      {
        heading: "Scope & Adjustments",
        body: [
          "If you have a question about a specific invoice, clean-up engagement, or hourly setup session, please contact info@dudikbookkeepingsolutions.com so Kim can review it directly with you.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updatedAt: "Last updated: 2026",
    intro:
      "These terms govern the use of the Dudik Bookkeeping Solutions LLC website.",
    sections: [
      {
        heading: "Scope of Bookkeeping Services",
        body: [
          "Dudik Bookkeeping Solutions LLC provides bookkeeping, catch-up and clean-up, payroll support, 1099-NEC preparation, and QuickBooks Online setup and training.",
          "We do not provide tax return preparation or filing, financial audits, legal advice, or investment advice. We work alongside your CPA.",
        ],
      },
      {
        heading: "Quotes & Pricing",
        body: [
          "Listed starting prices reflect standard starting tiers. Final pricing is confirmed following a free consultation based on transaction volume, number of accounts, and service scope.",
        ],
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    updatedAt: "Last updated: 2026",
    intro:
      "Dudik Bookkeeping Solutions LLC is committed to making this website usable and accessible for all visitors.",
    sections: [
      {
        heading: "Accessibility Practices",
        body: [
          "This website uses semantic HTML landmarks, keyboard-navigable controls, visible focus states, sufficient color contrast, and respects reduced-motion preferences.",
        ],
      },
      {
        heading: "Feedback & Assistance",
        body: [
          "If you experience difficulty accessing any content or submitting a quote request, please email info@dudikbookkeepingsolutions.com for prompt assistance.",
        ],
      },
    ],
  },
};
