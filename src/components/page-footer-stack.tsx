import { ClientReviewsSection } from "@/components/client-reviews-section";
import { CommercialMetricsSection } from "@/components/commercial-metrics-section";
import { SiteFooter } from "@/components/site-footer";
import ourRealtorsBg from "@/personalresidence/OurRealtorsImage.jpeg";

type PageFooterStackProps = {
  metricsAlt?: string;
  showReviews?: boolean;
};

export function PageFooterStack({
  metricsAlt = "S&R Estate Agents team",
  showReviews = true,
}: PageFooterStackProps) {
  return (
    <>
      {showReviews && <ClientReviewsSection />}
      <CommercialMetricsSection backgroundImage={ourRealtorsBg} backgroundAlt={metricsAlt} />
      <SiteFooter />
    </>
  );
}
