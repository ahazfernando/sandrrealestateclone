import type { Metadata } from "next";

import { PageFooterStack } from "@/components/page-footer-stack";
import { PropertyListingsSection } from "@/components/property-listings-section";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/commercialpage/CommercialPropertyIMageD1.jpg";

export const metadata: Metadata = {
  title: "Commercial For Sale",
  description:
    "Browse premium commercial properties for sale: office, retail, and industrial opportunities across Melbourne and Victoria.",
};

export default function CommercialForSalePage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Commercial"
        eyebrow="Commercial"
        title="For Sale"
        description="Office towers, retail frontages, and industrial assets strategically positioned for investors and occupiers ready to transact."
        image={heroImage}
        cta={{ label: "View listings", href: "#listings" }}
      />
      <div id="listings">
        <PropertyListingsSection variant="commercial" />
      </div>
      <PageFooterStack metricsAlt="S&R Estate Agents commercial sales team" />
    </main>
  );
}
