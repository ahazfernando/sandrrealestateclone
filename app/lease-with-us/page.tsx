import type { Metadata } from "next";

import { InquiryFormSection } from "@/components/inquiry-form-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { RentalPropertyShowcase } from "@/components/rental-property-showcase";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/personalresidence/OurRealtorsImage.jpeg";

export const metadata: Metadata = {
  title: "Lease With Us",
  description:
    "List your rental property with S&R Estate Agents. Professional leasing, tenant screening, and property management across Melbourne.",
};

export default function LeaseWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Rental"
        eyebrow="Landlords"
        title="Lease With Us"
        description="Maximise your rental return with professional leasing, quality tenant selection, and ongoing property management."
        image={heroImage}
      />
      <RentalPropertyShowcase />
      <InquiryFormSection
        formSource="lease-with-us"
        eyebrow="List for Lease"
        title="Put your property in expert hands"
        description="Partner with S&R for leasing campaigns backed by market data, professional photography, and rigorous tenant screening."
        messagePlaceholder="Tell us about your rental property and leasing goals"
        submitLabel="Submit Enquiry"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents leasing and management team" />
    </main>
  );
}
