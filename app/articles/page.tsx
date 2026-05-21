import type { Metadata } from "next";

import { ArticlesGridSection } from "@/components/articles-grid-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Market insights, selling guides, and property news from the S&R Estate Agents team across Melbourne and Victoria.",
};

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="Insights"
        title="Articles"
        description="Expert perspectives on buying, selling, leasing, and investing, curated by our residential and commercial specialists."
        image={heroImage}
      />
      <ArticlesGridSection variant="articles" />
      <PageFooterStack metricsAlt="S&R Estate Agents insights" />
    </main>
  );
}
