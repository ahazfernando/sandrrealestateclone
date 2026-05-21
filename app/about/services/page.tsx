import type { Metadata } from "next";

import { ServicesProcessSection } from "@/components/services-process-section";
import { ShopByServiceSection } from "@/components/shop-by-service-section";
import { FeaturedPropertyShowcase } from "@/components/featured-property-showcase";
import { PageFooterStack } from "@/components/page-footer-stack";
import { ServicesHero } from "@/components/services-hero";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Residential sales, commercial advisory, property management, and market appraisals: full-spectrum services from S&R Estate Agents.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <ServicesHero />
      <ShopByServiceSection />
      <FeaturedPropertyShowcase />
      <ServicesProcessSection />
      <PageFooterStack metricsAlt="S&R Estate Agents services" />
    </main>
  );
}
