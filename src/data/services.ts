export interface ServiceItem {
  id: string;
  slug: string;
  icon: "book" | "history" | "users" | "file-spreadsheet" | "settings";
  title: string;
  audience: string;
  homeDescription: string;
  fullDescription: string;
  homePrice: string;
  fullPrice: string;
  showOnHome: boolean;
}

export const servicesPageMeta = {
  eyebrow: "SERVICES",
  title: "Our services",
  subtitle:
    "Remote bookkeeping for Tampa Bay and nationwide. Tailored service, transparent pricing and personal support.",
  homeEyebrow: "SERVICES",
  homeTitle: "Pick the help your business needs",
  homeSubtitle: "Start with one service or combine them as you grow.",
} as const;

export const servicesList: ServiceItem[] = [
  {
    id: "monthly-bookkeeping",
    slug: "monthly-bookkeeping",
    icon: "book",
    title: "Monthly Bookkeeping",
    audience: "For owners who want clean books every month.",
    homeDescription:
      "Categorization, reconciliation and monthly reports in QuickBooks Online.",
    fullDescription:
      "Categorization, bank and card reconciliation, profit and loss, balance sheet, QuickBooks Online management.",
    homePrice: "From $150 / month",
    fullPrice: "From $150 per month",
    showOnHome: true,
  },
  {
    id: "catch-up-clean-up",
    slug: "catch-up-clean-up",
    icon: "history",
    title: "Catch-Up and Clean-Up",
    audience: "For books that are behind or messy.",
    homeDescription:
      "Fix messy or behind books and get your records tax ready.",
    fullDescription:
      "Correct errors, reconcile old accounts and get records tax ready.",
    homePrice: "From $200 / month of cleanup",
    fullPrice: "From $200 per month of cleanup",
    showOnHome: true,
  },
  {
    id: "payroll-support",
    slug: "payroll-support",
    icon: "users",
    title: "Payroll Support",
    audience: "For small teams that need payroll handled right.",
    homeDescription: "Payroll help, reports and year end documents.",
    fullDescription:
      "Processing help, payroll reports, provider coordination and year end documents.",
    homePrice: "From $75 / month",
    fullPrice: "From $75 per month",
    showOnHome: true,
  },
  {
    id: "1099-preparation",
    slug: "1099-preparation",
    icon: "file-spreadsheet",
    title: "1099 Preparation",
    audience: "For businesses that pay contractors.",
    homeDescription:
      "Contractor tracking, W-9 collection and 1099-NEC filing.",
    fullDescription:
      "Identify contractors, collect W-9 forms, prepare and file 1099-NEC.",
    homePrice: "$25 per form, $75 min",
    fullPrice: "$25 per form, $75 minimum",
    showOnHome: true,
  },
  {
    id: "quickbooks-setup-training",
    slug: "quickbooks-setup-training",
    icon: "settings",
    title: "QuickBooks Online Setup and Training",
    audience: "For owners starting or switching to QuickBooks.",
    homeDescription: "Setup, chart of accounts and training for you or your team.",
    fullDescription: "Setup, chart of accounts and training for you or your team.",
    homePrice: "$75 / hour",
    fullPrice: "$75 per hour",
    showOnHome: true,
  },
  {
    id: "financial-reporting",
    slug: "financial-reporting",
    icon: "file-spreadsheet",
    title: "Financial Reporting & Analysis",
    audience: "For owners who need clear insights from their numbers.",
    homeDescription: "Custom reports, KPI dashboards and cash flow forecasting.",
    fullDescription:
      "Monthly KPI dashboards, cash flow forecasting, budget vs actuals, and CFO-level insights.",
    homePrice: "From $100 / month",
    fullPrice: "From $100 per month",
    showOnHome: true,
  },
];

export const whatWeDoNotDo = {
  title: "What we do not do",
  description:
    "No tax preparation or filing, no audits, no legal advice and no investment advice. Kim works alongside your CPA.",
} as const;
