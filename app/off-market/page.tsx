import type { Metadata } from "next";

// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { offMarketFooterMetrics } from "@/components/commercial-metrics-section";
import { InquiryFormSection } from "@/components/inquiry-form-section";
import { OffMarketAudience } from "@/components/off-market/off-market-audience";
import { OffMarketFaq } from "@/components/off-market/off-market-faq";
import { OffMarketHero } from "@/components/off-market/off-market-hero";
import { OffMarketProcess } from "@/components/off-market/off-market-process";
import { OffMarketRegionsSection } from "@/components/off-market/off-market-regions-section";
import { OffMarketTrust } from "@/components/off-market/off-market-trust";
import { PageFooterStack } from "@/components/page-footer-stack";
import teamImage from "@/assets/rentalpage/make_them_look_younger_2K_202605262147.jpeg";

export const metadata: Metadata = {
  title: "Off Market",
  description:
    "Access exclusive off-market residential opportunities across Australia and international markets with S&R Estate Agents.",
};

export default function OffMarketPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <OffMarketHero />
      <OffMarketRegionsSection />
      <OffMarketProcess />
      <OffMarketAudience />
      <OffMarketTrust />
      <OffMarketFaq />
      <InquiryFormSection
        id="register"
        formSource="off-market"
        eyebrow="Buyer register"
        title="Register your interest"
        description="Share your property brief and our off-market specialists will contact you with matched opportunities. All enquiries are handled confidentially."
        messagePlaceholder="Budget, preferred suburbs or countries, property type, and timeline"
        submitLabel="Join the register"
      />
      {/* <ClientReviewsSection /> */}
      <PageFooterStack
        backgroundImage={teamImage}
        metrics={offMarketFooterMetrics}
        metricsAlt="S&R Estate Agents off-market specialists"
      />
    </main>
  );
}
