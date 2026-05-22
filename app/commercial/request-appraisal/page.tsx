import type { Metadata } from "next";

import { InquiryFormSection } from "@/components/inquiry-form-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { RequestAppraisalHero } from "@/components/request-appraisal-hero";

export const metadata: Metadata = {
  title: "Commercial Request an Appraisal",
  description:
    "Request a professional commercial property appraisal from S&R Estate Agents. Office, retail, and industrial valuations across Victoria.",
};

export default function CommercialRequestAppraisalPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <RequestAppraisalHero
        activeLabel="Commercial"
        eyebrow="Commercial Valuation"
        title="Unlock Your Asset's|True Market Value"
        description="Understand your asset's true position with an evidence-based commercial appraisal from our experienced advisory team."
      />
      <InquiryFormSection
        formSource="commercial-appraisal"
        eyebrow="Free Commercial Appraisal"
        title="Know What Your Asset Is Worth"
        showTitleArrow
        description="Receive a clear, no-obligation valuation grounded in comparable transactions, current tenancy, and market demand in your precinct."
        messagePlaceholder="Tell us about your commercial property and objectives"
        submitLabel="Request Appraisal"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents commercial advisory team" />
    </main>
  );
}
