import type { Metadata } from "next";

import { CommercialCtaSection } from "@/components/commercial-cta-section";
import { CommercialHero } from "@/components/commercial-hero";
import { CommercialListingsSection } from "@/components/commercial-listings-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { CommercialServicesSection } from "@/components/commercial-services-section";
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
      <CommercialMetricsSection />
      <CommercialServicesSection />
      <CommercialListingsSection />
      <CommercialCtaSection />
      <SiteFooter />
    </main>
  );
}
