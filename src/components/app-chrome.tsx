"use client";

import { usePathname } from "next/navigation";

import { ScrollToHeroButton } from "@/components/scroll-to-hero-button";
import { SocialSidebar } from "@/components/social-sidebar";

const AUTH_PATHS = ["/sign-in", "/sign-up", "/pending-approval"];

export function AppChrome() {
  const pathname = usePathname();
  const hideChrome = AUTH_PATHS.some((path) => pathname === path);

  if (hideChrome) {
    return null;
  }

  return (
    <>
      <SocialSidebar />
      <ScrollToHeroButton />
    </>
  );
}
