import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { CommercialCtaSection } from "@/components/commercial-cta-section";
import { CommercialHero } from "@/components/commercial-hero";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { CommercialPropertyShowcase } from "@/components/commercial-property-showcase";
import { OverviewProcessSection } from "@/components/overview-process-section";
import { SiteFooter } from "@/components/site-footer";
import { commercialProcessContent } from "@/lib/overview-process-steps";

export const metadata: Metadata = {
  title: "Commercial",
  description:
    "Innovating luxury commercial real estate. Office, retail, industrial leasing and investment sales across Australia.",
};

export default function CommercialPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <CommercialHero />
      <CommercialPropertyShowcase />
      <CommercialMetricsSection />
      <OverviewProcessSection content={commercialProcessContent} />
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <CommercialCtaSection />
      <SiteFooter />
    </main>
  );
}
