import type { StaticImageData } from "next/image";

import commercialImage from "@/assets/commercialpage/CommercialPropertyIMageD1.jpg";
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
      "Browse premium residences across Melbourne and Victoria, from first homes to luxury estates tailored to how you live.",
  },
  {
    category: "Commercial Advisory",
    headline: "Guidance for every commercial move",
    image: commercialImage,
    imageAlt: "Commercial property in Melbourne",
    path: "/commercial/for-sale",
    accent:
      "Office, retail, and industrial leasing and divestments backed by local market intelligence.",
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
