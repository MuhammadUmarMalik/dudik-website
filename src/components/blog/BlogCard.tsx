import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import { InteractiveCard } from "@/components/motion/InteractiveCard";

const COVER_MAP: Record<string, string> = {
  "top-tips-for-affordable-small-business-bookkeeping-services":
    "/images/blog-cover-tips.svg",
  "quality-bookkeeping-solutions-for-small-business-owners":
    "/images/blog-cover-quality.svg",
  "professional-bookkeeping-services-monthly-quarterly-annual-options":
    "/images/blog-cover-cadence.svg",
};

export function BlogCard({ post }: { post: BlogPost }) {
  const coverSrc = COVER_MAP[post.slug] || "/images/blog-cover-tips.svg";

  return (
    <InteractiveCard>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white transition-shadow duration-250 hover:border-teal-700/30 hover:shadow-[0_14px_32px_rgba(10,38,68,0.08)]">
        <Link
          href={`/blog/${post.slug}`}
          className="block overflow-hidden bg-surface-muted"
        >
          <Image
            src={coverSrc}
            alt={post.coverLabel}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="aspect-[5/3] object-cover transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-medium text-ink-muted">
            {post.date} <span aria-hidden="true" className="mx-1.5">|</span>{" "}
            {post.readTime}
          </p>

          <h2 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-navy-900">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors hover:text-teal-700"
            >
              {post.title}
            </Link>
          </h2>

          <div className="mt-auto pt-6 flex flex-col gap-2">
            <p className="text-xs font-medium text-ink-muted">
              By {post.author}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex w-fit items-center text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              Read post
            </Link>
          </div>
        </div>
      </article>
    </InteractiveCard>
  );
}