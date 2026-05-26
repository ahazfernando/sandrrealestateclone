// import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { SiteFooter } from "@/components/site-footer";
import ourRealtorsBg from "@/assets/rentalpage/RealEstateAgents.png";

type PageFooterStackProps = {
  metricsAlt?: string;
};

export function PageFooterStack({
  metricsAlt = "S&R Estate Agents team",
}: PageFooterStackProps) {
  return (
    <>
      {/* <ClientReviewsSection /> */}
      <CommercialMetricsSection backgroundImage={ourRealtorsBg} backgroundAlt={metricsAlt} />
      <SiteFooter />
    </>
  );
}
