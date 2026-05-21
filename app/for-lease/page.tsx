import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { PropertyListingsSection } from "@/components/property-listings-section";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/rentalpage/eec8dfedb4e84597c3ad7b41432e4a55 1.png";

export const metadata: Metadata = {
  title: "For Lease",
  description:
    "Discover premium rental homes and apartments for lease across Melbourne and Victoria with S&R Estate Agents.",
};

export default function ForLeasePage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Rental"
        eyebrow="Rental"
        title="For Lease"
        description="From inner-city apartments to family homes, curated rentals vetted for quality, location, and liveability."
        image={heroImage}
        cta={{ label: "Browse listings", href: "#listings" }}
      />
      <div id="listings">
        <PropertyListingsSection variant="rental" />
      </div>
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <PageFooterStack metricsAlt="S&R Estate Agents leasing team" />
    </main>
  );
}
