import type { Metadata } from "next";

import { FaqSection } from "@/components/faq-section";
import { InquiryFormSection } from "@/components/inquiry-form-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/commercialpage/InquiriesImageD1.jpeg";
import { rentalFaqItems } from "@/lib/rental-faq";

export const metadata: Metadata = {
  title: "Property Management FAQ",
  description:
    "Answers to common questions about property management, inspections, rent reviews, and landlord services with S&R Estate Agents.",
};

export default function PropertyManagementFaqPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Rental"
        eyebrow="Property Management"
        title="FAQ"
        description="Everything you need to know about our landlord services, tenant management, and rental property care."
        image={heroImage}
      />
      <FaqSection
        title="Property management questions"
        description="Can't find what you're looking for? Our property management team is here to help."
        items={rentalFaqItems}
      />
      <InquiryFormSection
        formSource="property-management"
        eyebrow="Get in Touch"
        title="Speak with our management team"
        description="Submit your enquiry and a property manager will respond within one business day."
        messagePlaceholder="Tell us about your rental property and management needs"
        submitLabel="Send Enquiry"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents property management team" />
    </main>
  );
}
