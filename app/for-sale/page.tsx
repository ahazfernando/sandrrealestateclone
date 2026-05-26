import type { Metadata } from "next";

import { AgentsSection } from "@/components/agents-section";
// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { ForSaleHero } from "@/components/for-sale-hero";
import { ForSaleListings } from "@/components/for-sale-listings";
import { OverviewProcessSection } from "@/components/overview-process-section";
import { SiteFooter } from "@/components/site-footer";
import { residentialProcessContent } from "@/lib/overview-process-steps";
import ourRealtorsBg from "@/personalresidence/OurRealtorsImage.jpeg";

export const metadata: Metadata = {
  title: "For Sale",
  description:
    "Browse premium residential properties for sale across Melbourne and Victoria with S&R Estate Agents.",
};

export default function ForSalePage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <ForSaleHero />
      <div id="listings">
        <ForSaleListings />
      </div>
      <CommercialMetricsSection
        backgroundImage={ourRealtorsBg}
        backgroundAlt="S&R Estate Agents residential specialists"
      />
      <OverviewProcessSection content={residentialProcessContent} />
      {/* <ClientReviewsSection /> */}
      <AgentsSection className="mt-0 border-t border-border bg-white py-16 sm:py-20 lg:py-24" />
      <SiteFooter />
    </main>
  );
}
