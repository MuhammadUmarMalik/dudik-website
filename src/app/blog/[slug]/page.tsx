import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { FadeUp } from "@/components/motion/FadeUp";
import { ShareBar } from "@/components/blog/ShareBar";
import { CtaBanner } from "@/components/sections/CtaBanner";

const COVER_MAP: Record<string, string> = {
  "top-tips-for-affordable-small-business-bookkeeping-services":
    "/images/blog-cover-tips.svg",
  "quality-bookkeeping-solutions-for-small-business-owners":
    "/images/blog-cover-quality.svg",
  "professional-bookkeeping-services-monthly-quarterly-annual-options":
    "/images/blog-cover-cadence.svg",
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedIso,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const coverSrc = COVER_MAP[post.slug] || "/images/blog-cover-tips.svg";
  const postUrl = `${siteConfig.url.replace(/\/$/, "")}/blog/${post.slug}`;

  return (
    <>
      <article className="py-10 sm:py-16">
        <Container>
          <FadeUp immediate className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Posts</span>
            </Link>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15] text-balance">
              {post.title}
            </h1>

            <p className="mt-4 text-sm font-medium text-ink-muted">
              By {post.author} <span aria-hidden="true" className="mx-2">|</span>{" "}
              <time dateTime={post.publishedIso}>{post.date}</time>{" "}
              <span aria-hidden="true" className="mx-2">|</span> {post.readTime}
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted">
              <Image
                src={coverSrc}
                alt={post.coverLabel}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="aspect-[16/9] object-cover"
              />
            </div>

            <div className="mx-auto mt-10 max-w-2xl flex flex-col gap-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3 flex flex-col gap-3 text-base leading-relaxed text-ink-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <ShareBar title={post.title} url={postUrl} />
            </div>
          </FadeUp>
        </Container>
      </article>

      <CtaBanner variant="inner" />
    </>
  );
}