import type { Metadata } from "next";
import { blogIndexData, blogPosts } from "@/data/blog";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { FadeUp } from "@/components/motion/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { BlogCard } from "@/components/blog/BlogCard";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Simple bookkeeping guidance for small business owners on monthly bookkeeping, catch-up and clean-up, payroll, and staying tax ready.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
        <Container>
          <FadeUp immediate>
            <SectionHeader
              eyebrow={blogIndexData.eyebrow}
              title={blogIndexData.title}
              subtitle={blogIndexData.subtitle}
              align="left"
              headingAs="h1"
            />
          </FadeUp>
        </Container>
      </section>

      <section className="pb-10 sm:pb-14">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <BlogCard post={post} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <CtaBanner variant="inner" />
    </>
  );
}
