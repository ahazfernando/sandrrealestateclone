import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/estateagents/RealEstateAgent02.webp";

export const metadata: Metadata = {
  title: "The Founders",
  description:
    "Meet the founders of S&R Estate Agents, leadership rooted in local expertise and client-first service.",
};

export default function FoundersPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="About Us"
        title="The Founders"
        description="The vision and values behind S&R Estate Agents, built on transparency, market intelligence, and exceptional client care."
        image={heroImage}
      />
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <PageFooterStack metricsAlt="S&R Estate Agents founders" />
    </main>
  );
}
