import type { Metadata } from "next";

import { InquiryFormSection } from "@/components/inquiry-form-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { RequestAppraisalHero } from "@/components/request-appraisal-hero";

export const metadata: Metadata = {
  title: "Rental Request an Appraisal",
  description:
    "Request a rental appraisal for your investment property. Understand fair market rent with S&R Estate Agents.",
};

export default function RentalRequestAppraisalPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <RequestAppraisalHero
        activeLabel="Rental"
        eyebrow="Rental Valuation"
        title="Know Exactly What Your|Property Can Earn"
        description="Get an accurate rental appraisal backed by comparable leases and current demand in your suburb."
      />
      <InquiryFormSection
        formSource="rental-appraisal"
        eyebrow="Rental Appraisal"
        title="Understand your rental return"
        description="Whether renewing a lease or preparing to list, we will provide a clear rental range based on current market evidence."
        messagePlaceholder="Tell us about your rental property"
        submitLabel="Request Appraisal"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents rental advisory team" />
    </main>
  );
}
