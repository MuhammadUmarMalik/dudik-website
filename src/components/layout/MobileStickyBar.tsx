import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-white/95 px-4 py-3 backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        {siteConfig.phoneHref ? (
          <a
            href={siteConfig.phoneHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "card" }),
              "w-full"
            )}
          >
            <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Call</span>
          </a>
        ) : (
          <Link
            href="/contact#contact-details"
            className={cn(
              buttonVariants({ variant: "outline", size: "card" }),
              "w-full"
            )}
          >
            <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Call</span>
          </Link>
        )}

        <Link
          href="/contact"
          className={cn(
            buttonVariants({ variant: "navy", size: "card" }),
            "w-full"
          )}
        >
          Free Quote
        </Link>
      </div>
    </div>
  );
}
