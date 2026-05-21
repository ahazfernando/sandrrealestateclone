import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { TeamAccordionSection } from "@/components/team-accordion-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/estateagents/RealEstateAgent04.jpg";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the S&R Estate Agents team: sales, leasing, commercial, and property management specialists across Melbourne.",
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="About Us"
        title="Our Team"
        description="Multidisciplinary experts united by a commitment to exceptional outcomes for buyers, sellers, landlords, and tenants."
        image={heroImage}
      />
      <TeamAccordionSection />
      <AgentsSection className="mt-0 border-t border-border bg-muted/20 py-16 sm:py-20 lg:py-24" />
      <PageFooterStack metricsAlt="S&R Estate Agents team" />
    </main>
  );
}
