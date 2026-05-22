import type { Metadata } from "next";

import { InquiryFormSection } from "@/components/inquiry-form-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SellWithUsBenefits } from "@/components/sell-with-us-benefits";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/commercialpage/InquiriesImageD1.jpeg";

export const metadata: Metadata = {
  title: "Commercial Sell With Us",
  description:
    "List your commercial property with S&R Estate Agents. Expert marketing and transaction management for office, retail, and industrial assets.",
};

export default function CommercialSellWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Commercial"
        eyebrow="Partner With S&R"
        title="Sell With Us"
        description="From single assets to portfolio divestments, tailored campaigns backed by commercial market intelligence."
        image={heroImage}
      />
      <InquiryFormSection
        formSource="commercial-sell"
        eyebrow="List Your Asset"
        title="Start Your Commercial Sale"
        description="Tell us about your property and objectives. Our commercial specialists will craft a tailored strategy for office, retail, or industrial assets."
        messagePlaceholder="Tell us about your commercial property and timeline"
        submitLabel="Submit Enquiry"
      />
      <SellWithUsBenefits />
      <PageFooterStack metricsAlt="S&R Estate Agents commercial selling team" />
    </main>
  );
}
