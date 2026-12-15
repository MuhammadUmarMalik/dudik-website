export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  publishedIso: string;
  readTime: string;
  author: string;
  category: string;
  coverLabel: string;
  sections: BlogSection[];
}

export const blogIndexData = {
  eyebrow: "BLOG",
  title: "Bookkeeping tips for small business owners",
  subtitle:
    "Simple guidance on monthly bookkeeping, clean up, payroll and staying tax ready.",
} as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "top-tips-for-affordable-small-business-bookkeeping-services",
    title: "Top Tips for Affordable Small Business Bookkeeping Services",
    excerpt:
      "Practical ways small business owners can keep monthly bookkeeping costs predictable while staying organized and tax ready.",
    date: "4 August 2025",
    publishedIso: "2025-08-04",
    readTime: "1 min read",
    author: "Kim Dudik",
    category: "Monthly Bookkeeping",
    coverLabel: "Small Business Bookkeeping Tips",
    sections: [
      {
        heading: "Understand your bookkeeping needs",
        paragraphs: [
          "Start by listing what you actually need each month: the number of bank and credit card accounts, your average monthly transaction volume, and whether you run payroll or pay contractors.",
          "Knowing your scope upfront helps you avoid paying for features you do not use while ensuring every required account is reconciled accurately.",
        ],
      },
      {
        heading: "Choose the right bookkeeping service",
        paragraphs: [
          "Look for clear flat-rate monthly packages instead of unpredictable hourly billing. Flat pricing makes it easy to budget and keeps expectations clear on both sides.",
          "Working directly with a dedicated bookkeeper also saves time, because you are not repeating your business context to a rotating call center.",
        ],
      },
      {
        heading: "Use technology for efficiency",
        paragraphs: [
          "Cloud bookkeeping platforms like QuickBooks Online connect securely to your bank feeds and organize transactions in one place.",
          "Keeping receipts digital and avoiding manual spreadsheet entry reduces errors and cuts down on cleanup hours.",
        ],
      },
      {
        heading: "Organize your financial documents",
        paragraphs: [
          "Separate personal and business spending into dedicated accounts, and keep contractor W-9 forms and loan statements in one folder.",
          "Clean source records speed up monthly reconciliations and keep catch-up work minimal.",
        ],
      },
      {
        heading: "Review your reports regularly",
        paragraphs: [
          "Once your books are reconciled each month, take ten minutes to read your Profit and Loss statement and Balance Sheet.",
          "Regular check-ins help you catch duplicate charges early, watch cash flow, and make hiring or spending decisions with real numbers.",
        ],
      },
      {
        heading: "Final thoughts",
        paragraphs: [
          "Affordable bookkeeping is not about cutting corners—it is about matching the right monthly routine to the size of your business.",
          "If your books are behind or taking up your evenings, a quick consultation can show you the simplest path to staying current.",
        ],
      },
    ],
  },
  {
    slug: "quality-bookkeeping-solutions-for-small-business-owners",
    title: "Quality Bookkeeping Solutions for Small Business Owners",
    excerpt:
      "What separates reliable, CPA-ready bookkeeping from basic data entry—and why reconciliation matters every single month.",
    date: "4 August 2025",
    publishedIso: "2025-08-04",
    readTime: "1 min read",
    author: "Kim Dudik",
    category: "Clean Records",
    coverLabel: "Quality Bookkeeping Solutions",
    sections: [
      {
        heading: "Reconciliation is the foundation",
        paragraphs: [
          "Automated bank feeds are helpful, but importing transactions is only half the job. Every bank, credit card, and loan account still needs to be reconciled against monthly statements.",
          "Reconciliation catches missing deposits, duplicated transfers, and miscategorized expenses before they distort your financial picture.",
        ],
      },
      {
        heading: "Consistency you can share with your CPA",
        paragraphs: [
          "Clean monthly books mean your CPA does not have to spend billable tax hours untangling spreadsheets or hunting for missing records.",
          "When your Profit and Loss and Balance Sheet are accurate all year, tax season becomes a routine handoff rather than a scramble.",
        ],
      },
      {
        heading: "Personal accountability matters",
        paragraphs: [
          "Small businesses run best when the person maintaining your books knows your vendors, seasonal cycles, and reporting goals.",
          "Consistent, in-house attention keeps your numbers dependable month after month.",
        ],
      },
    ],
  },
  {
    slug: "professional-bookkeeping-services-monthly-quarterly-annual-options",
    title: "Professional Bookkeeping Services: Monthly, Quarterly, Annual Options",
    excerpt:
      "How to decide between monthly bookkeeping, periodic clean-up, and annual tax-ready preparation based on your business rhythm.",
    date: "4 August 2025",
    publishedIso: "2025-08-04",
    readTime: "1 min read",
    author: "Kim Dudik",
    category: "Bookkeeping Cadence",
    coverLabel: "Monthly, Quarterly & Annual Options",
    sections: [
      {
        heading: "When monthly bookkeeping fits best",
        paragraphs: [
          "Most active small businesses benefit from monthly bookkeeping. Frequent transactions, payroll, and contractor payments are much easier to categorize while details are still fresh.",
          "Monthly reconciliations also give you timely Profit and Loss and Balance Sheet reports to guide day-to-day decisions.",
        ],
      },
      {
        heading: "When catch-up or periodic clean-up helps",
        paragraphs: [
          "If your books have fallen a few months—or a full year—behind, a structured Catch-Up and Clean-Up brings prior periods back into balance before moving into a steady monthly cadence.",
          "Once past months are reconciled, staying current takes far less time and effort.",
        ],
      },
      {
        heading: "Preparing for year-end and 1099s",
        paragraphs: [
          "Even businesses with simple activity need organized year-end records, W-9 tracking, and timely 1099-NEC filings for eligible contractors.",
          "Choosing the right schedule early ensures nothing slips through the cracks as deadlines approach.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
