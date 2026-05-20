"use client";

import { useEffect, useState } from "react";

import { SiteHeaderBar } from "@/components/site-header-bar";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 80;

type StickyHeaderProps = {
  activeHref?: string;
};

export function StickyHeader({ activeHref = "/" }: StickyHeaderProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 sm:px-4 md:px-5 transition-all duration-300 ease-out",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0",
      )}
      aria-hidden={!visible}
    >
      <SiteHeaderBar activeHref={activeHref} className="mt-3" />
    </header>
  );
}
