import type { StaticImageData } from "next/image";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import agent03 from "@/estateagents/RealEstateAgent03.jpg";
import agent04 from "@/estateagents/RealEstateAgent04.jpg";
import agent05 from "@/estateagents/RealEstateAgent05.jpg";
import agent06 from "@/estateagents/ce69a61205a95a2aa632e4bc8799733d.jpg";

export type TeamMember = {
  name: string;
  role: string;
  image: StaticImageData;
};

export const teamMembers: TeamMember[] = [
  { name: "Sarah Richardson", role: "Co-Founder & Principal", image: agent01 },
  { name: "Michael Reynolds", role: "Co-Founder & Director", image: agent02 },
  { name: "James Mitchell", role: "Senior Sales Consultant", image: agent03 },
  { name: "Olivia Carter", role: "Leasing Specialist", image: agent04 },
  { name: "Daniel Brooks", role: "Commercial Advisor", image: agent05 },
  { name: "Emily Lawson", role: "Property Manager", image: agent06 },
];
