"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Mail, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
}

export function MobileNavDrawer({
  open,
  onOpenChange,
  pathname,
}: MobileNavDrawerProps) {
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-[2px] transition-opacity duration-200 md:hidden"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <aside
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l border-border-subtle bg-white p-6 shadow-xl md:hidden"
        role="dialog"
        aria-label="Navigation menu"
      >
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-navy-900 transition-colors hover:bg-surface-tint cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mt-4 flex flex-1 flex-col">
          <nav className="flex flex-col gap-1.5">
            {siteConfig.navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors",
                    active
                      ? "bg-berry-50 font-semibold text-berry-600"
                      : "text-navy-900 hover:bg-surface-tint"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-border-subtle pt-6 flex flex-col gap-4">
            <Link
              href="/contact"
              onClick={() => onOpenChange(false)}
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "w-full"
              )}
            >
              Get a Free Quote
            </Link>

            <div className="flex flex-col gap-2.5 text-xs text-ink-muted">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 hover:text-navy-900"
              >
                <Mail className="h-4 w-4 text-teal-700 shrink-0" />
                <span className="break-all">{siteConfig.email}</span>
              </a>
              {siteConfig.phoneHref ? (
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-navy-900"
                >
                  <Phone className="h-4 w-4 text-teal-700 shrink-0" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-teal-700 shrink-0" />
                  <span>{siteConfig.phoneDisplay}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}