# Dudik Bookkeeping Solutions LLC Website

Production-ready, responsive website for **Dudik Bookkeeping Solutions LLC**, built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui-style primitives, Lucide React, Framer Motion, and React Hook Form + Zod based on the Figma wireframe (`Dudik Bookkeeping Solutions Wireframe.pdf`).

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + design tokens in `src/app/globals.css`
- **UI Primitives:** Radix UI (`@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`) + `class-variance-authority` + Lucide React
- **Forms & Validation:** React Hook Form + `@hookform/resolvers/zod` + shared Zod schema (`src/lib/validation/contact.ts`)
- **Motion:** Framer Motion (`src/lib/motion.ts`) following the wireframe motion spec (`cubic-bezier(0.22, 1, 0.36, 1)`, 500–700ms fade-up, 100–150ms stagger, 200–300ms hover, 250–350ms accordion, `opacity`/`transform` only, and `prefers-reduced-motion` support)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your environment file from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. Verify type checking, linting, and production build:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Environment Variables

See `.env.example` for all supported variables:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL used for metadata, Open Graph, `sitemap.xml`, and `robots.txt` (defaults to `https://dudikbookkeepingsolutions.com`). |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional | Confirmed business phone number. When unset, the UI displays `Phone to confirm` without inventing a number. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Confirmed LinkedIn profile URL for Kim Dudik. |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | External consultation scheduling link (replaces the wireframe booking placeholder). |
| `RESEND_API_KEY` | Optional* | Resend API key for live contact form email delivery. |
| `CONTACT_FROM_EMAIL` | Optional* | Verified sender email used with Resend (e.g., `Website <noreply@dudikbookkeepingsolutions.com>`). |
| `CONTACT_TO_EMAIL` | Optional | Recipient inbox (defaults to `info@dudikbookkeepingsolutions.com`). |
| `CONTACT_WEBHOOK_URL` | Optional* | Alternative webhook endpoint if you prefer delivering inquiries to Formspree, Make, Zapier, or an internal API. |

\*If neither `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` nor `CONTACT_WEBHOOK_URL` is configured, `/api/contact` does **not** simulate a successful send. Instead, it returns HTTP `503` with `{ configured: false }`, and the contact form displays an informative notice with a pre-filled `mailto:` button so visitors can still send their quote request directly.

## Routes Implemented

- `/` — Home (Hero + Monthly Snapshot, Pain Points, Services Preview, Comparison, Packages, How It Works, Meet the Owner, FAQs, CTA Banner)
- `/services` — Full services breakdown + "What we do not do" notice
- `/pricing` — Monthly packages, Add-On services, and interactive FAQ accordion
- `/about` — Owner story (Kim Dudik), trust bar, and "How Kim works" pillars
- `/contact` — Quote request form with Zod validation, contact details card, and next steps
- `/blog` & `/blog/[slug]` — Bookkeeping articles with article detail view and share controls
- `/privacy-policy`, `/refund-policy`, `/terms`, `/accessibility` — Policy pages linked in the footer and consent checkbox
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and custom `404` page
