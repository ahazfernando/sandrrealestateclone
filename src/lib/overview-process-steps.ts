export type OverviewProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type OverviewProcessContent = {
  eyebrow: string;
  title: string;
  titleLine2?: string;
  subtitle: string;
  steps: OverviewProcessStep[];
};

export const commercialProcessContent: OverviewProcessContent = {
  eyebrow: "Expert Real Estate",
  title: "Proven process for",
  titleLine2: "success with Expert Real Estate",
  subtitle: "Market insight from brief to settlement across office, retail, and industrial assets",
  steps: [
    {
      number: "01",
      title: "Tailored brief",
      description:
        "Share your asset, timeline, and goals. We align on leasing, sale, or acquisition before market work starts.",
    },
    {
      number: "02",
      title: "Appraisal & strategy",
      description:
        "Evidence-based valuation from comparables and tenancy data, then pricing and campaign timing for your asset.",
    },
    {
      number: "03",
      title: "Campaign & exposure",
      description:
        "Targeted marketing and qualified enquiries with clear reporting from launch through to offer.",
    },
    {
      number: "04",
      title: "Negotiate & settle",
      description:
        "We manage offers, due diligence, and handover with transparent updates through to settlement.",
    },
  ],
};

export const rentalProcessContent: OverviewProcessContent = {
  eyebrow: "Expert Real Estate",
  title: "Proven process for",
  titleLine2: "success with Expert Real Estate",
  subtitle: "Professional leasing for landlords and tenants across Melbourne and Victoria",
  steps: [
    {
      number: "01",
      title: "Appraisal & advice",
      description:
        "Clear rent expectations from local demand and comparable leases before listing or search begins.",
    },
    {
      number: "02",
      title: "Presentation & marketing",
      description:
        "Professional photos, market-led pricing, and targeted ads to attract quality tenants.",
    },
    {
      number: "03",
      title: "Applications & screening",
      description:
        "Thorough checks and fair shortlisting so landlords choose with confidence.",
    },
    {
      number: "04",
      title: "Lease & management",
      description:
        "Lease setup, inspections, and ongoing management with owners and tenants kept informed.",
    },
  ],
};

export const residentialProcessContent: OverviewProcessContent = {
  eyebrow: "Expert Real Estate",
  title: "Proven process for",
  titleLine2: "success with Expert Real Estate",
  subtitle: "A clear path from appraisal to settlement, built around your selling goals",
  steps: [
    {
      number: "01",
      title: "Accurate market appraisal",
      description:
        "Data-driven pricing from local sales so your home attracts the right buyers early.",
    },
    {
      number: "02",
      title: "Premium presentation",
      description:
        "Photography, styling, and copy that present your property at its best.",
    },
    {
      number: "03",
      title: "Targeted marketing",
      description:
        "Digital, print, and buyer-network campaigns to maximise qualified enquiry.",
    },
    {
      number: "04",
      title: "Negotiation & settlement",
      description:
        "Clear guidance on offers, contracts, and settlement through to completion.",
    },
  ],
};
