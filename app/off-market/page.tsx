import type { Metadata } from "next";

import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { InquiryFormSection } from "@/components/inquiry-form-section";
import { OffMarketAudience } from "@/components/off-market/off-market-audience";
import { OffMarketFaq } from "@/components/off-market/off-market-faq";
import { OffMarketListings } from "@/components/off-market/off-market-listings";
import { OffMarketProcess } from "@/components/off-market/off-market-process";
import { OffMarketStats } from "@/components/off-market/off-market-stats";
import { OffMarketTrust } from "@/components/off-market/off-market-trust";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/home/generate_me_this_image_2K_202605222145.jpeg";
import discreetSaleImage from "@/personalresidence/OurRealtorsImage.jpeg";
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
        eyebrow="Exclusive access"
        title="Off Market"
        description="Discreet opportunities for qualified buyers and vendors. Register your brief to receive curated listings matched to your goals — before they launch publicly."
        image={heroImage}
        cta={{ label: "Register interest", href: "#register" }}
      />
      <OffMarketStats />
      <OffMarketProcess />
      <OffMarketListings properties={offMarketProperties} />
      <OffMarketAudience />
      <OffMarketTrust />
      <OffMarketFaq />
      <InquiryFormSection
        id="register"
        formSource="off-market"
        eyebrow="Buyer register"
        title="Register your interest"
        description="Share your property brief and our off-market specialists will contact you with matched opportunities. All enquiries are handled confidentially."
        messagePlaceholder="Budget, preferred suburbs, property type, and timeline"
        submitLabel="Join the register"
      />
      <ClientReviewsSection />
      <CommercialMetricsSection
        backgroundImage={discreetSaleImage}
        backgroundAlt="S&R Estate Agents off-market team"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents off-market specialists" />
    </main>
  );
}
