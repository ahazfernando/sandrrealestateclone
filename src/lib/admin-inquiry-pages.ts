import type { InquirySource } from "@/lib/inquiries";

export type AdminInquiryPageConfig = {
  title: string;
  description: string;
  publicHref?: string;
  publicLabel?: string;
  sources?: InquirySource[];
};

export const adminInquiryPages = {
  all: {
    title: "All Inquiries",
    description:
      "Every form submission from the public website — consultations, appraisals, leads, and off-market registrations.",
  },
  residentialAppraisal: {
    title: "Residential Appraisals",
    description:
      "Leads from the Request an Appraisal form — contact details, property address, and vendor notes.",
    publicHref: "/request-appraisal",
    publicLabel: "Open Request Appraisal form",
    sources: ["residential-appraisal"],
  },
  sellWithUs: {
    title: "Sell With Us Leads",
    description: "Homeowners listing with S&R — property address, contact, and sale timeline.",
    publicHref: "/sell-with-us",
    publicLabel: "Open Sell With Us form",
    sources: ["sell-with-us"],
  },
  leaseWithUs: {
    title: "Lease With Us Leads",
    description: "Landlords registering rental properties — leasing goals and property details.",
    publicHref: "/lease-with-us",
    publicLabel: "Open Lease With Us form",
    sources: ["lease-with-us"],
  },
  rentalAppraisal: {
    title: "Rental Appraisals",
    description: "Rental appraisal requests — investment properties and expected rental returns.",
    publicHref: "/rental/request-appraisal",
    publicLabel: "Open Rental Appraisal form",
    sources: ["rental-appraisal"],
  },
  commercialAppraisal: {
    title: "Commercial Appraisals",
    description: "Commercial valuation enquiries — office, retail, and industrial assets.",
    publicHref: "/commercial/request-appraisal",
    publicLabel: "Open Commercial Appraisal form",
    sources: ["commercial-appraisal"],
  },
  commercialInquiries: {
    title: "Commercial Inquiries",
    description: "Commercial sell and divestment leads from the public website.",
    publicHref: "/commercial/sell-with-us",
    publicLabel: "Open Commercial Sell form",
    sources: ["commercial-sell"],
  },
} as const satisfies Record<string, AdminInquiryPageConfig>;
