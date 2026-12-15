export interface NavItem {
  label: string;
  href: string;
}

// const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";
// const rawLinkedIn = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "";
const rawBookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";

export const siteConfig = {
  name: "Dudik Bookkeeping Solutions",
  shortName: "Dudik Bookkeeping",
  legalEntity: "Dudik Bookkeeping Solutions LLC",
  tagline: "Bookkeeping for small businesses in Tampa Bay and remote nationwide.",
  serviceArea: "Tampa Bay, FL and remote nationwide",
  cityState: "Tampa Bay, FL",
  foundedYear: 2016,
  foundedOrigin: "Scranton, PA",
  copyrightYear: 2026,
  ownerName: "Kim Dudik",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://dudikbookkeepingsolutions.com",
  email: "info@dudikbookkeepingsolutions.com",
  phone: "+18138389520",
  phoneDisplay: "813-838-9520",
  phoneHref: "tel:+18138389520",
  linkedinUrl: "https://www.linkedin.com/in/kim-dudik-339329a5/",
  bookingUrl: rawBookingUrl || null,
  navItems: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerServices: [
    { label: "Monthly Bookkeeping", href: "/services#monthly-bookkeeping" },
    { label: "Catch-Up and Clean-Up", href: "/services#catch-up-clean-up" },
    { label: "Payroll Support", href: "/services#payroll-support" },
    { label: "1099 Preparation", href: "/services#1099-preparation" },
    { label: "QuickBooks Online Setup and Training", href: "/services#quickbooks-setup-training" },
  ] satisfies NavItem[],
  footerCompany: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Terms", href: "/terms" },
    { label: "Accessibility", href: "/accessibility" },
  ] satisfies NavItem[],
} as const;
