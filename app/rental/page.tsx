import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { RentalCtaSection } from "@/components/rental-cta-section";
import { RentalHero } from "@/components/rental-hero";
import { OverviewProcessSection } from "@/components/overview-process-section";
import { RentalPropertyShowcase } from "@/components/rental-property-showcase";
import { SiteFooter } from "@/components/site-footer";
import { rentalProcessContent } from "@/lib/overview-process-steps";
import ourRealtorsBg from "@/personalresidence/OurRealtorsImage.jpeg";

export const metadata: Metadata = {
  title: "Rental",
  description:
    "Discover premium rental homes across Melbourne and Victoria. S&R Estate Agents connects tenants and landlords with exceptional properties.",
};

export default function RentalPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <RentalHero />
      <RentalPropertyShowcase />
      <CommercialMetricsSection
        backgroundImage={ourRealtorsBg}
        backgroundAlt="S&R Estate Agents rental specialists"
      />
      <OverviewProcessSection content={rentalProcessContent} />
      {/* <ClientReviewsSection /> */}
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <RentalCtaSection />
      <SiteFooter />
    </main>
  );
}
