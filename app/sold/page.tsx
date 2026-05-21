import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { PropertyGridSection } from "@/components/property-grid-section";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/house-sunset.jpg";
import { soldProperties } from "@/lib/page-properties";

export const metadata: Metadata = {
  title: "Sold Properties",
  description:
    "Explore recently sold residential properties across Melbourne and Victoria with S&R Estate Agents.",
};

export default function SoldPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Residential"
        eyebrow="Residential"
        title="Sold Properties"
        description="A showcase of recent sales demonstrating our market reach, negotiation strength, and commitment to exceptional outcomes."
        image={heroImage}
        cta={{ label: "Request an appraisal", href: "/request-appraisal" }}
      />
      <PropertyGridSection
        eyebrow="Recent results"
        title="Homes we have successfully sold"
        description="Browse a selection of completed residential transactions. Contact our team for comparable sales data in your suburb."
        properties={soldProperties}
        badge="Sold"
      />
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <PageFooterStack metricsAlt="S&R Estate Agents sales specialists" />
    </main>
  );
}
