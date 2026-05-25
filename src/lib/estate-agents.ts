import type { StaticImageData } from "next/image";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import agent03 from "@/estateagents/RealEstateAgent03.jpg";
import agent04 from "@/estateagents/RealEstateAgent04.jpg";
import agent05 from "@/estateagents/RealEstateAgent05.jpg";

export type AgentExperienceMilestone = {
  year: string;
  title: string;
  organization?: string;
  description: string;
};

export type EstateAgent = {
  name: string;
  image: StaticImageData;
  alt: string;
  role: string;
  specialty: string;
  bio: string;
  experience: AgentExperienceMilestone[];
};

export const estateAgents: EstateAgent[] = [
  {
    name: "James Mitchell",
    image: agent01,
    alt: "James Mitchell, estate agent",
    role: "Senior Sales Consultant",
    specialty: "Luxury residential & bayside homes",
    bio: "James pairs deep suburb knowledge with calm negotiation to help families secure homes that match how they live.",
    experience: [
      {
        year: "2022",
        title: "Senior Sales Consultant",
        organization: "S&R Estate Agents",
        description:
          "Leads premium residential campaigns across Melbourne's inner-east and bayside corridors.",
      },
      {
        year: "2018",
        title: "Licensed Estate Agent",
        organization: "Independent boutique agency",
        description:
          "Managed end-to-end sales for family homes and investment properties across Victoria.",
      },
      {
        year: "2014",
        title: "Sales Associate",
        organization: "Metro residential group",
        description:
          "Built expertise in buyer advocacy, auction strategy, and contract negotiation.",
      },
      {
        year: "2012",
        title: "Property administration",
        organization: "Melbourne sales office",
        description: "Started in listings coordination and client onboarding.",
      },
    ],
  },
  {
    name: "Olivia Carter",
    image: agent02,
    alt: "Olivia Carter, estate agent",
    role: "Leasing & lifestyle specialist",
    specialty: "Apartments & inner-city living",
    bio: "Olivia helps tenants and owners navigate leasing with clarity, from first inspection through to handover.",
    experience: [
      {
        year: "2023",
        title: "Leasing specialist",
        organization: "S&R Estate Agents",
        description:
          "Oversees rental portfolios, tenant matching, and landlord reporting across Melbourne CBD and surrounds.",
      },
      {
        year: "2019",
        title: "Property manager",
        organization: "Urban rentals collective",
        description:
          "Delivered proactive maintenance programs and transparent reporting for investors.",
      },
      {
        year: "2016",
        title: "Leasing coordinator",
        organization: "Inner-city agency",
        description: "Handled applications, references, and lease renewals for high-rise stock.",
      },
      {
        year: "2014",
        title: "Client services",
        organization: "Property group",
        description: "Supported inspections, enquiries, and move-in coordination.",
      },
    ],
  },
  {
    name: "Daniel Brooks",
    image: agent03,
    alt: "Daniel Brooks, estate agent",
    role: "Commercial advisory lead",
    specialty: "Office, retail & industrial",
    bio: "Daniel advises owners and occupiers on commercial moves backed by comparable evidence and local demand insight.",
    experience: [
      {
        year: "2021",
        title: "Commercial advisory lead",
        organization: "S&R Estate Agents",
        description:
          "Guides divestments, acquisitions, and leasing for SME and institutional clients across Victoria.",
      },
      {
        year: "2017",
        title: "Commercial agent",
        organization: "National brokerage",
        description:
          "Negotiated office and industrial transactions with a focus on yield and tenant covenants.",
      },
      {
        year: "2013",
        title: "Research analyst",
        organization: "Commercial research desk",
        description: "Produced market briefs on vacancy, incentives, and cap-rate trends.",
      },
      {
        year: "2011",
        title: "Business development",
        organization: "Property services firm",
        description: "Supported landlord outreach and asset positioning.",
      },
    ],
  },
  {
    name: "Emily Lawson",
    image: agent04,
    alt: "Emily Lawson, estate agent",
    role: "Buyer's advocate",
    specialty: "First-home & upgrade buyers",
    bio: "Emily simplifies complex purchases with structured search plans and transparent communication at every milestone.",
    experience: [
      {
        year: "2024",
        title: "Buyer's advocate",
        organization: "S&R Estate Agents",
        description:
          "Represents purchasers in off-market and on-market campaigns with disciplined due diligence.",
      },
      {
        year: "2020",
        title: "Sales consultant",
        organization: "Residential agency",
        description:
          "Specialised in first-home buyer education and auction preparation.",
      },
      {
        year: "2017",
        title: "Client relationship manager",
        organization: "Finance-aligned brokerage",
        description: "Coordinated inspections, conveyancing timelines, and settlement milestones.",
      },
      {
        year: "2015",
        title: "Marketing coordinator",
        organization: "Boutique agency",
        description: "Supported campaign launches and digital listing assets.",
      },
    ],
  },
  {
    name: "Michael Torres",
    image: agent05,
    alt: "Michael Torres, estate agent",
    role: "Auction & campaigns director",
    specialty: "High-demand suburbs",
    bio: "Michael designs launch strategies that maximise exposure while keeping vendors informed from appraisal to settlement.",
    experience: [
      {
        year: "2020",
        title: "Campaigns director",
        organization: "S&R Estate Agents",
        description:
          "Leads auction and private-sale programs for premium stock across Melbourne and regional Victoria.",
      },
      {
        year: "2016",
        title: "Auctioneer & sales agent",
        organization: "Auction-focused agency",
        description:
          "Conducted on-site auctions and managed vendor expectations through competitive bidding.",
      },
      {
        year: "2012",
        title: "Sales agent",
        organization: "Suburban residential office",
        description: "Built a track record in renovation-ready homes and investor stock.",
      },
      {
        year: "2010",
        title: "Market research intern",
        organization: "Valuation practice",
        description: "Compiled comparable sales data and suburb performance reports.",
      },
    ],
  },
];
