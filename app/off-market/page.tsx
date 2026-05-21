import type { Metadata } from "next";

import { PageFooterStack } from "@/components/page-footer-stack";
import { PropertyGridSection } from "@/components/property-grid-section";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/house-architectural.jpg";
import { offMarketProperties } from "@/lib/page-properties";

export const metadata: Metadata = {
  title: "Off Market",
  description:
    "Access exclusive off-market residential opportunities before they hit the public market with S&R Estate Agents.",
};

export default function OffMarketPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Residential"
        eyebrow="Residential"
        title="Off Market"
        description="Discreet opportunities for qualified buyers. Register your interest to receive curated off-market listings matched to your brief."
        image={heroImage}
        cta={{ label: "Register interest", href: "#register" }}
      />
      <PropertyGridSection
        eyebrow="Exclusive access"
        title="Curated off-market opportunities"
        description="These properties are available to registered buyers before public campaign launch. Enquire for full details and inspection access."
        properties={offMarketProperties}
        badge="Off Market"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents off-market specialists" />
    </main>
  );
}
