import type { Metadata } from "next";

// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { RequestAppraisalForm } from "@/components/request-appraisal-form";
import { RequestAppraisalHero } from "@/components/request-appraisal-hero";
import { SiteFooter } from "@/components/site-footer";
import ourRealtorsBg from "@/personalresidence/OurRealtorsImage.jpeg";

export const metadata: Metadata = {
  title: "Request an Appraisal",
  description:
    "Discover your home's true market value. Request a professional property appraisal from S & R Estate Agents.",
};

export default function RequestAppraisalPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <RequestAppraisalHero />
      <RequestAppraisalForm />
      {/* <ClientReviewsSection /> */}
      <CommercialMetricsSection
        backgroundImage={ourRealtorsBg}
        backgroundAlt="S&R Estate Agents realtors team"
      />
      <SiteFooter />
    </main>
  );
}
