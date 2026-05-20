import type { Metadata } from "next";

import { AboutUsHero } from "@/components/about-us-hero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Where life grows in every detail. Learn about our premium homes and the team behind S & R Estate Agents.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <AboutUsHero />
    </main>
  );
}
