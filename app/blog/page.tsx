import type { Metadata } from "next";

import { BlogPageClient } from "@/components/blog/BlogPageClient";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import { getArticles } from "@/lib/blogs";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import heroImage from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Market insights, selling guides, and property news from the S&R Estate Agents team across Melbourne and Victoria.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `Blog | ${SITE_NAME}`,
    description:
      "Market insights, selling guides, and property news from the S&R Estate Agents team.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${SITE_NAME}`,
    description:
      "Market insights, selling guides, and property news from the S&R Estate Agents team.",
  },
};

export default async function BlogPage() {
  const allArticles = await getArticles();

  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="Insights"
        title="Blog"
        description="Expert perspectives on buying, selling, leasing, and investing, curated by our residential and commercial specialists."
        image={heroImage}
      />
      <BlogPageClient allArticles={allArticles} />
      <PageFooterStack metricsAlt="S&R Estate Agents insights" />
    </main>
  );
}
