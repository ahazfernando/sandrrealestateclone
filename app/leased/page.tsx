import type { Metadata } from "next";

import { PageFooterStack } from "@/components/page-footer-stack";
import { PropertyGridSection } from "@/components/property-grid-section";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/rentalpage/RealEstateAgents.png";
import { leasedProperties } from "@/lib/page-properties";

export const metadata: Metadata = {
  title: "Leased Properties",
  description:
    "View recently leased rental properties across Melbourne, Victoria with S&R Estate Agents.",
};

export default function LeasedPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Lease"
        eyebrow="Rental"
        title="Leased"
        description="Recent leasing results demonstrating strong tenant demand and efficient campaign management across our portfolio."
        image={heroImage}
      />
      <PropertyGridSection
        eyebrow="Recent leases"
        title="Properties we have successfully leased"
        description="A selection of completed tenancies. Landlords, contact us to discuss leasing strategy for your asset."
        properties={leasedProperties}
        badge="Leased"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents leasing specialists" />
    </main>
  );
}
