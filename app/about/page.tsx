import type { Metadata } from "next";

import {
  AboutFoundersSection,
  AboutServicesSection,
  AboutTeamSection,
} from "@/components/about-page-sections";
import { AboutUsHero } from "@/components/about-us-hero";
import { PageFooterStack } from "@/components/page-footer-stack";

export const metadata: Metadata = {
  title: "Our Company",
  description:
    "Where life grows in every detail. Learn about S&R Estate Agents, our story, team, and full-spectrum property services.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <AboutUsHero />
      <AboutFoundersSection />
      <AboutTeamSection />
      <AboutServicesSection />
      <PageFooterStack metricsAlt="S&R Estate Agents team" showReviews={false} />
    </main>
  );
}
