import type { FaqItem } from "@/data/home";

export interface PricingTier {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: string;
  billingNote: string;
  recommended?: boolean;
  features: string[];
  mobileSummary: string;
}

export interface AddOnService {
  id: string;
  name: string;
  price: string;
}

export const pricingCopy = {
  homeEyebrow: "PRICING",
  homeTitle: "Flat monthly packages. No hourly billing.",
  homeSubtitle: "Your final price is set after a free consultation.",
  pageEyebrow: "PRICING",
  pageTitle: "Transparent, affordable pricing",
  pageSubtitle:
    "Flat rate packages with no hourly billing and no surprises. Final price is set after a free consultation.",
} as const;

export const pricingTiers: PricingTier[] = [
  {
    id: "essential",
    slug: "essential",
    name: "Essential",
    subtitle: "For getting organized",
    price: "$150",
    billingNote: "/month, starting at",
    features: [
      "Up to 50 transactions",
      "Up to 2 bank or credit card accounts",
      "Monthly reconciliation",
      "Profit and loss plus balance sheet",
      "Email support",
    ],
    mobileSummary: "Up to 50 transactions, up to 2 accounts",
  },
  {
    id: "growth",
    slug: "growth",
    name: "Growth",
    subtitle: "For busy, growing businesses",
    price: "$300",
    billingNote: "/month, starting at",
    recommended: true,
    features: [
      "Up to 150 transactions",
      "Up to 4 accounts",
      "Reconciliation",
      "Profit and loss, balance sheet and cash flow summary",
      "Monthly review call",
      "Priority email support",
    ],
    mobileSummary: "Up to 150 transactions, up to 4 accounts, review call",
  },
  {
    id: "premium",
    slug: "premium",
    name: "Premium",
    subtitle: "For higher volume and staff",
    price: "$500",
    billingNote: "/month, starting at",
    features: [
      "Up to 300 transactions",
      "Up to 6 accounts",
      "Reconciliation",
      "Full monthly reports",
      "Monthly review call",
      "Payroll support for up to 5 employees",
      "Priority support",
    ],
    mobileSummary: "Up to 300 transactions, up to 6 accounts, payroll support",
  },
];

export const addOnServices = {
  eyebrow: "ADD ON SERVICES",
  title: "Add what you need",
  items: [
    {
      id: "addon-payroll",
      name: "Payroll Support",
      price: "from $75 per month",
    },
    {
      id: "addon-1099",
      name: "1099 Preparation",
      price: "$25 per form, $75 minimum",
    },
    {
      id: "addon-qbo",
      name: "QuickBooks Setup and Training",
      price: "$75 per hour, most setups take 2 to 4 hours",
    },
    {
      id: "addon-accounts",
      name: "Additional Accounts",
      price: "$50 per month per account",
    },
    {
      id: "addon-cleanup",
      name: "Catch-Up and Clean-Up",
      price: "from $200 per month of cleanup",
    },
  ] satisfies AddOnService[],
} as const;

export const pricingFaqData = {
  eyebrow: "QUESTIONS",
  title: "Before you start",
  items: [
    {
      id: "long-term-contract",
      question: "Is there a long term contract?",
      answer:
        "No. You can start with a free quote and there is no long contract.",
    },
    {
      id: "final-price",
      question: "How is my final price set?",
      answer:
        "After a free consultation, based on your transactions and accounts.",
    },
    {
      id: "prepare-taxes",
      question: "Do you prepare or file taxes?",
      answer:
        "No tax returns, audits, legal or investment advice. Kim works alongside your CPA. 1099-NEC filing is included in 1099 Preparation.",
    },
    {
      id: "how-to-cancel",
      question: "How do I cancel?",
      answer:
        "There is no long-term contract. Cancel with 30 days written notice by email to Kim before your next billing period.",
    },
  ] satisfies FaqItem[],
} as const;
