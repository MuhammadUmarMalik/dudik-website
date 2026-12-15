export interface WorkPillar {
  id: string;
  icon: "user-check" | "search-check" | "bar-chart";
  title: string;
  description: string;
}

export const aboutPageData = {
  eyebrow: "ABOUT",
  title: "Meet the owner",
  subtitle: "Kim Dudik, Owner",
  paragraphs: [
    "Dudik Bookkeeping Solutions was founded in 2016 in Scranton, PA and is now based in Tampa Bay, serving small businesses locally and remotely nationwide.",
    "With 10 years of bookkeeping and accounting experience across industries, Kim started the firm to give small owners affordable, dependable help with personal attention.",
    "The approach is personal and detail focused. No one size fits all packages, no outsourcing, and clear communication every month.",
  ],
  cta: { label: "Get a Free Quote", href: "/contact" },
  trustBar: [
    "QuickBooks ProAdvisor certified",
    "Fully insured",
    "In house, no outsourcing",
    "10 years experience",
  ],
  howKimWorks: {
    eyebrow: "HOW KIM WORKS",
    title: "Personal, clear and dependable",
    pillars: [
      {
        id: "personal-attention",
        icon: "user-check",
        title: "Personal attention",
        description:
          "You work with Kim, not a call center or an outsourced team.",
      },
      {
        id: "detail-focused",
        icon: "search-check",
        title: "Detail focused",
        description: "Books are reconciled and checked, not just entered.",
      },
      {
        id: "clear-reports",
        icon: "bar-chart",
        title: "Clear reports",
        description:
          "Monthly profit and loss and balance sheet you can understand.",
      },
    ] satisfies WorkPillar[],
  },
} as const;
