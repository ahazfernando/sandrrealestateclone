import type { Metadata } from "next";

import { CommercialPropertyGrid } from "@/components/commercial-property-grid";
import { PageFooterStack } from "@/components/page-footer-stack";
import { SubPageHero } from "@/components/sub-page-hero";
import heroImage from "@/assets/commercialpage/CommercialPropertyIMageD12.jpg";

export const metadata: Metadata = {
  title: "Commercial Sold",
  description:
    "View recently sold commercial properties: office, retail, and industrial transactions across Melbourne and Victoria.",
};

export default function CommercialSoldPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <SubPageHero
        activeLabel="Commercial"
        eyebrow="Commercial"
        title="Sold"
        description="Recent commercial transactions demonstrating our reach across office, retail, and industrial markets."
        image={heroImage}
      />
      <CommercialPropertyGrid
        eyebrow="Transaction history"
        title="Recently sold commercial assets"
        description="A selection of completed sales. Contact our commercial team for comparable evidence in your asset class."
        badge="Sold"
      />
      <PageFooterStack metricsAlt="S&R Estate Agents commercial specialists" />
    </main>
  );
}
