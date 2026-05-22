"use client";

import { ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const SHOW_AFTER_PX = 280;

const HERO_SELECTORS = [
  "#home-hero",
  "#page-hero",
  "main > section:first-of-type",
  "main > div:first-of-type",
];

function getHeroElement(): HTMLElement | null {
  for (const selector of HERO_SELECTORS) {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) return el;
  }
  return null;
}

export function ScrollToHeroButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }

    const update = () => {
      const hero = getHeroElement();
      if (hero) {
        setVisible(hero.getBoundingClientRect().bottom < 48);
      } else {
        setVisible(window.scrollY > SHOW_AFTER_PX);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isAdmin, pathname]);

  const scrollToHero = useCallback(() => {
    const hero = getHeroElement();
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (isAdmin) return null;

  return (
    <button
      type="button"
      onClick={scrollToHero}
      aria-label="Back to top of page"
      className={cn(
        "fixed bottom-6 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-black/75 lg:right-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ChevronUp className="h-5 w-5" strokeWidth={1.75} aria-hidden />
    </button>
  );
}
