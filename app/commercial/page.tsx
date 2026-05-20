import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { CommercialCtaSection } from "@/components/commercial-cta-section";
import { CommercialHero } from "@/components/commercial-hero";
import { CommercialListingsSection } from "@/components/commercial-listings-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { CommercialPropertyShowcase } from "@/components/commercial-property-showcase";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Commercial",
  description:
    "Innovating luxury commercial real estate. Office, retail, industrial leasing and investment sales across Australia.",
};

export default function CommercialPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <CommercialHero />
      <CommercialListingsSection />
      <CommercialMetricsSection />
      <CommercialPropertyShowcase />
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <CommercialCtaSection />
      <SiteFooter />
    </main>
  );
}
