"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";

const MobileNavDrawer = dynamic(
  () =>
    import("@/components/layout/MobileNavDrawer").then(
      (mod) => mod.MobileNavDrawer
    ),
  { ssr: false }
);

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleOpenMobileMenu = () => {
    setHasOpenedDrawer(true);
    setMobileOpen(true);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur-sm transition-shadow duration-300",
        scrolled
          ? "shadow-[0_6px_24px_rgba(10,38,68,0.06)]"
          : "shadow-none"
      )}
    >
      <Container className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
        <BrandLogo tone="dark" />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1.5 text-sm font-medium transition-colors duration-200",
                  active
                    ? "font-semibold text-berry-600"
                    : "text-ink hover:text-teal-700"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-berry-600 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center",
                    active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {siteConfig.phoneHref && (
            <a
              href={siteConfig.phoneHref}
              className="text-sm font-semibold text-ink hover:text-teal-700 transition-colors whitespace-nowrap"
            >
              {siteConfig.phoneDisplay}
            </a>
          )}
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "primary", size: "md" }))}
          >
            Get a Free Quote
          </Link>
        </div>

        <div className="flex md:hidden items-center">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={handleOpenMobileMenu}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-subtle bg-white px-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-tint cursor-pointer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          {hasOpenedDrawer ? (
            <MobileNavDrawer
              open={mobileOpen}
              onOpenChange={setMobileOpen}
              pathname={pathname}
            />
          ) : null}
        </div>
      </Container>
    </header>
  );
}
