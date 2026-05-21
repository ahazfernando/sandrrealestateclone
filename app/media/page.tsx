import type { Metadata } from "next";

import { ArticlesGridSection } from "@/components/articles-grid-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/commercialpage/CommercialPropertyImageD3.jpg";

export const metadata: Metadata = {
  title: "In the Media",
  description:
    "Press coverage and media features highlighting S&R Estate Agents across Australian property publications.",
};

export default function MediaPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="Press"
        title="In the Media"
        description="Recognition and features across leading property media, celebrating our team, listings, and market commentary."
        image={heroImage}
      />
      <ArticlesGridSection variant="media" />
      <PageFooterStack metricsAlt="S&R Estate Agents media" />
    </main>
  );
}
