import type { Metadata } from "next";

// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { SellWithUsBenefits } from "@/components/sell-with-us-benefits";
import { SellWithUsCta } from "@/components/sell-with-us-cta";
import { SellWithUsForm } from "@/components/sell-with-us-form";
import { SellWithUsHero } from "@/components/sell-with-us-hero";
import { SiteFooter } from "@/components/site-footer";
import ourRealtorsBg from "@/personalresidence/OurRealtorsImage.jpeg";

export const metadata: Metadata = {
  title: "Sell With Us",
  description:
    "List your property with S&R Estate Agents. Expert marketing, local market insight, and a seamless selling experience across Melbourne and Victoria.",
};

export default function SellWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SellWithUsHero />
      <SellWithUsForm />
      <SellWithUsBenefits />
      {/* <ClientReviewsSection /> */}
      <CommercialMetricsSection
        backgroundImage={ourRealtorsBg}
        backgroundAlt="S&R Estate Agents selling team"
      />
      <SellWithUsCta />
      <SiteFooter />
    </main>
  );
}
