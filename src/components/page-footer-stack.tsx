// import { ClientReviewsSection } from "@/components/client-reviews-section";
import {
  CommercialMetricsSection,
  type MetricItem,
} from "@/components/commercial-metrics-section";
import { SiteFooter } from "@/components/site-footer";
import ourRealtorsBg from "@/assets/rentalpage/RealEstateAgents.png";
import type { StaticImageData } from "next/image";

type PageFooterStackProps = {
  metricsAlt?: string;
  backgroundImage?: StaticImageData;
  metrics?: MetricItem[];
};

export function PageFooterStack({
  metricsAlt = "S&R Estate Agents team",
  backgroundImage = ourRealtorsBg,
  metrics,
}: PageFooterStackProps) {
  return (
    <>
      {/* <ClientReviewsSection /> */}
      <CommercialMetricsSection
        backgroundImage={backgroundImage}
        backgroundAlt={metricsAlt}
        metrics={metrics}
      />
      <SiteFooter />
    </>
  );
}
