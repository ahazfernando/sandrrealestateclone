import type { InquirySource } from "@/lib/inquiries";

export const INQUIRY_SOURCE_PATHS: Record<InquirySource, string> = {
  consultation: "/",
  "residential-appraisal": "/request-appraisal",
  "sell-with-us": "/sell-with-us",
  "lease-with-us": "/lease-with-us",
  "commercial-appraisal": "/commercial/request-appraisal",
  "commercial-sell": "/commercial/sell-with-us",
  "rental-appraisal": "/rental/request-appraisal",
  "property-management": "/property-management-faq",
  "off-market": "/off-market",
};

export function inquiryHref(source: InquirySource, pagePath?: string): string {
  return pagePath ?? INQUIRY_SOURCE_PATHS[source];
}
