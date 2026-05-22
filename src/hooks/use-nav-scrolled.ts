"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const SCROLL_THRESHOLD = 8;

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function getScrollSnapshot() {
  return window.scrollY > SCROLL_THRESHOLD;
}

function getScrollServerSnapshot() {
  return false;
}

/** Reliable scroll detection for fixed nav backgrounds (works with React 19 / Next.js). */
export function useNavScrolled() {
  return useSyncExternalStore(subscribeToScroll, getScrollSnapshot, getScrollServerSnapshot);
}

/** True when the hero block (by id) has left the top of the viewport. */
export function usePastHero(heroId?: string) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!heroId) {
      setPastHero(false);
      return;
    }

    const hero = document.getElementById(heroId);
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      root: null,
      threshold: 0,
      rootMargin: "0px 0px 0px 0px",
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  return pastHero;
}
