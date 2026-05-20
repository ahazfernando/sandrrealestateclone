import type { Metadata } from "next";

import { RequestAppraisalForm } from "@/components/request-appraisal-form";
import { RequestAppraisalHero } from "@/components/request-appraisal-hero";
import { SiteFooter } from "@/components/site-footer";
import { StickyHeader } from "@/components/sticky-header";

export const metadata: Metadata = {
  title: "Request an Appraisal",
  description:
    "Discover your home's true market value. Request a professional property appraisal from S & R Estate Agents.",
};

export default function RequestAppraisalPage() {
  return (
    <main className="min-h-screen bg-white text-foreground">
      <RequestAppraisalHero />
      <StickyHeader activeHref="/request-appraisal" />
      <RequestAppraisalForm />
      <SiteFooter />
    </main>
  );
}
