import type { StaticImageData } from "next/image";

import overseasImage from "@/home/ColomboPortCity.jpeg";
import rentalImage from "@/assets/rentalpage/rental-hero.png";
import appraisalsImage from "@/assets/realtorteam/AppraisalsFormHeader.png";
import familyImage from "@/home/FamilyImageD1.jpeg";

export type ServiceCollection = {
  category: string;
  headline: string;
  image: StaticImageData;
  imageAlt: string;
  path: string;
  accent: string;
};

export const serviceCollections: ServiceCollection[] = [
  {
    category: "Residential Sales",
    headline: "Find homes that fit your life",
    image: familyImage,
    imageAlt: "Family in their home",
    path: "/for-sale",
    accent:
      "Browse premium residences across Melbourne, Victoria, from first homes to luxury estates tailored to how you live.",
  },
  {
    category: "Investment Overseas",
    headline: "Global opportunities, local guidance",
    image: overseasImage,
    imageAlt: "Overseas investment property briefing",
    path: "/off-market",
    accent:
      "Curated international opportunities with local due diligence and end-to-end advisory support.",
  },
  {
    category: "Property Management",
    headline: "Leasing and care you can trust",
    image: rentalImage,
    imageAlt: "Rental property lifestyle",
    path: "/for-lease",
    accent:
      "Proactive management, quality tenants, and transparent reporting that protects your investment.",
  },
  {
    category: "Market Appraisals",
    headline: "Know your true market value",
    image: appraisalsImage,
    imageAlt: "Luxury home appraisal",
    path: "/request-appraisal",
    accent:
      "Evidence-based residential and commercial valuations grounded in comparable sales and demand.",
  },
];
