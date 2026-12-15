export interface PainPointItem {
  id: string;
  icon: "clock" | "alert" | "file";
  quote: string;
  description: string;
  resolution: string;
}

export interface ComparisonColumn {
  title: string;
  variant: "dark" | "light";
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const homeHeroData = {
  badge: "Tampa Bay and remote nationwide",
  headline: "Behind on your books? Get them clean, clear and tax ready.",
  subheadline:
    "Kim Dudik handles your bookkeeping personally, so you stop losing evenings to spreadsheets and always know where your money is.",
  primaryCta: { label: "Get My Free Quote", href: "/contact" },
  secondaryCta: { label: "View Pricing", href: "/pricing" },
  trustSignals: ["QuickBooks ProAdvisor", "Fully insured", "Since 2016"],
  snapshot: {
    title: "Your monthly snapshot",
    items: [
      "Accounts reconciled",
      "Profit and loss ready",
      "Balance sheet ready",
    ],
    footnote: "Sample illustration, not client data",
  },
} as const;

export const painPointsData = {
  eyebrow: "SOUND FAMILIAR?",
  title: "Messy books cost you more than time",
  subtitle: "If any of these feel close to home, you are in the right place.",
  items: [
    {
      id: "night-books",
      icon: "clock",
      quote: "“I do the books at night.”",
      description:
        "Hours that should go to customers or family go to receipts and categories.",
      resolution: "We take monthly bookkeeping off your plate.",
    },
    {
      id: "months-behind",
      icon: "alert",
      quote: "“I am months behind.”",
      description:
        "Old transactions pile up and tax season starts to feel like a threat.",
      resolution: "Catch-up and clean-up gets you current.",
    },
    {
      id: "untrusted-numbers",
      icon: "file",
      quote: "“I don't trust my numbers.”",
      description:
        "Hard to hire, spend or price with confidence when reports are unclear.",
      resolution: "You get clear reports every month.",
    },
  ] satisfies PainPointItem[],
} as const;

export const differenceData = {
  eyebrow: "THE DIFFERENCE",
  title: "From catching up to staying ahead",
  columns: [
    {
      title: "Doing it alone",
      variant: "dark",
      items: [
        "Receipts in folders and inboxes",
        "Accounts that do not match",
        "Guessing what you can spend",
        "Scrambling before tax time",
      ],
    },
    {
      title: "Working with Kim",
      variant: "light",
      items: [
        "Transactions categorized",
        "Accounts reconciled monthly",
        "Clear profit and loss and balance sheet",
        "Organized records ready for your CPA",
      ],
    },
  ] satisfies ComparisonColumn[],
} as const;

export const howItWorksData = {
  eyebrow: "HOW IT WORKS",
  title: "Clean books in three simple steps",
  steps: [
    {
      number: "01",
      title: "Free consultation",
      description: "Tell Kim about your business and current books.",
    },
    {
      number: "02",
      title: "Setup or clean-up",
      description: "Your books are set up, or cleaned and reconciled.",
    },
    {
      number: "03",
      title: "Monthly reports",
      description: "Clear profit and loss and balance sheet every month.",
    },
  ] satisfies ProcessStep[],
} as const;

export const homeOwnerSectionData = {
  eyebrow: "MEET THE OWNER",
  title: "You work with Kim, not a call center",
  description:
    "Kim Dudik founded the firm in 2016 to give small business owners affordable, dependable help with personal attention. Now based in Tampa Bay, serving clients locally and remotely nationwide.",
  highlights: [
    "10 years of bookkeeping and accounting experience",
    "In house, never outsourced",
    "Clear communication every month",
  ],
  cta: { label: "Talk to Kim", href: "/contact" },
} as const;

export const homeFaqData = {
  eyebrow: "QUESTIONS",
  title: "Before you start",
  items: [
    {
      id: "long-term-contract",
      question: "Is there a long term contract?",
      answer:
        "No. You can start with a free quote and there is no long contract. Cancel with 30 days written notice.",
    },
    {
      id: "final-price",
      question: "How is my final price set?",
      answer:
        "After a free consultation, based on your transactions and accounts.",
    },
    {
      id: "months-behind",
      question: "My books are months behind. Can you help?",
      answer: "Yes. Catch-Up and Clean-Up is made for this.",
    },
    {
      id: "prepare-taxes",
      question: "Do you prepare or file taxes?",
      answer:
        "No tax returns, audits, legal or investment advice. Kim works alongside your CPA. 1099-NEC filing is included in 1099 Preparation.",
    },
  ] satisfies FaqItem[],
} as const;

export const homeBottomCta = {
  title: "Stop guessing what your numbers say",
  description:
    "Tell Kim where your books stand today. You get a clear price, with no long contract and no surprise fees.",
  primaryCta: { label: "Get My Free Quote", href: "/contact" },
  secondaryCta: { label: "View Pricing", href: "/pricing" },
} as const;

export const innerBottomCta = {
  title: "Ready for books you can trust?",
  description: "Start with a free quote. No long contract and no surprise fees.",
  primaryCta: { label: "Get a Free Quote", href: "/contact" },
} as const;
