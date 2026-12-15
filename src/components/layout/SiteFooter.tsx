import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-white pt-14 pb-28 md:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 flex flex-col gap-4">
            <BrandLogo tone="light" />
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              {siteConfig.footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              {siteConfig.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                {siteConfig.phoneHref ? (
                  <a
                    href={siteConfig.phoneHref}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-white/65">[{siteConfig.phoneDisplay}]</span>
                )}
              </li>
              <li>{siteConfig.cityState}</li>
              <li>
                {siteConfig.linkedinUrl ? (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/65">
          <p>
            Copyright {siteConfig.copyrightYear} {siteConfig.legalEntity}
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {siteConfig.legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
