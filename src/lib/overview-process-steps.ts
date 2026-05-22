export type OverviewProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type OverviewProcessContent = {
  title: string;
  subtitle: string;
  steps: OverviewProcessStep[];
};

export const commercialProcessContent: OverviewProcessContent = {
  title: "Proven process for success",
  subtitle: "We guide you through every stage of your commercial transaction",
  steps: [
    {
      number: "01",
      title: "Consult & brief",
      description:
        "Share your asset, timeline, and objectives. We align on whether you are leasing, selling, or acquiring before any market work begins.",
    },
    {
      number: "02",
      title: "Appraisal & strategy",
      description:
        "We analyse comparable sales, yields, and tenant demand to shape pricing, campaign timing, and the right approach for your property type.",
    },
    {
      number: "03",
      title: "Campaign & exposure",
      description:
        "Targeted marketing, qualified enquiries, and structured inspections — with clear reporting so you stay informed throughout the campaign.",
    },
    {
      number: "04",
      title: "Negotiate & settle",
      description:
        "From offer to contract and settlement, we manage negotiations, due diligence, and handover with transparency at every milestone.",
    },
  ],
};

export const rentalProcessContent: OverviewProcessContent = {
  title: "Proven process for success",
  subtitle: "We help landlords and tenants at every step of the rental journey",
  steps: [
    {
      number: "01",
      title: "Appraisal & advice",
      description:
        "We assess your property, local rental demand, and achievable rent so expectations are clear before listing or search begins.",
    },
    {
      number: "02",
      title: "Marketing & matching",
      description:
        "Professional presentation, targeted advertising, and enquiry handling to attract quality tenants or the right home for you.",
    },
    {
      number: "03",
      title: "Applications & screening",
      description:
        "Thorough tenant checks, reference verification, and fair shortlisting so landlords can choose with confidence.",
    },
    {
      number: "04",
      title: "Lease & management",
      description:
        "Lease preparation, bond registration, routine inspections, and ongoing support — keeping owners informed and tenants cared for.",
    },
  ],
};
