import type { Metadata } from "next";

import { AboutServicesSection } from "@/components/about-page-sections";
import { CommercialServicesSection } from "@/components/commercial-services-section";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/home/Give_the_image_again_2K_202605182232.jpeg";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Residential sales, commercial advisory, property management, and market appraisals: full-spectrum services from S&R Estate Agents.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="About"
        eyebrow="About Us"
        title="Our Services"
        description="From first home purchases to portfolio divestments, tailored strategies across residential, commercial, and rental markets."
        image={heroImage}
      />
      <AboutServicesSection />
      <CommercialServicesSection />
      <PageFooterStack metricsAlt="S&R Estate Agents services" />
    </main>
  );
}
