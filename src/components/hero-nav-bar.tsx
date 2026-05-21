"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

import navLogo from "@/logo/S&REstateAgentsLogoD1V1.png";
import { AboutNavDropdown } from "@/components/about-nav-dropdown";
import { CommercialNavDropdown } from "@/components/commercial-nav-dropdown";
import { RentalNavDropdown } from "@/components/rental-nav-dropdown";
import { ResidentialNavDropdown } from "@/components/residential-nav-dropdown";
import { navActiveDotClass, navTriggerClass } from "@/lib/nav-link-styles";
import type { NavTheme } from "@/lib/nav-link-styles";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 24;

const rightLinks = [{ label: "Articles", href: "/#blogs" }] as const;

type ActiveLabel = "Residential" | "Commercial" | "Rental" | "About";

type HeroNavBarProps = {
  activeLabel?: ActiveLabel;
  className?: string;
  /** Always show the solid dark background (e.g. property detail pages). */
  solid?: boolean;
};

function NavLink({
  label,
  href,
  active,
  theme,
}: {
  label: string;
  href: string;
  active?: boolean;
  theme: NavTheme;
}) {
  return (
    <Link href={href} className={navTriggerClass(theme, active)}>
      {label}
      {active && (
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full",
            navActiveDotClass(theme),
          )}
        />
      )}
    </Link>
  );
}

export function HeroNavBar({
  activeLabel = "Residential",
  className,
  solid = false,
}: HeroNavBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const theme: NavTheme = "dark";
  const showSolidBg = scrolled || solid;

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-[100] flex w-full items-center justify-between gap-4 px-5 py-4 transition-all duration-300 sm:px-8 lg:px-12 lg:py-5",
        showSolidBg ? "bg-black/90 shadow-md backdrop-blur-md" : "bg-transparent",
        className,
      )}
    >
      <Link
        href="/"
        className="relative shrink-0 transition opacity-90 hover:opacity-100"
        aria-label="S&R Estate Agents home"
      >
        <Image
          src={navLogo}
          alt="S&R Estate Agents"
          width={160}
          height={48}
          className="h-8 w-auto object-contain object-left sm:h-9 md:h-10"
          priority
        />
      </Link>

      <div className="ml-auto flex items-center gap-5 sm:gap-6 lg:gap-8">
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <ResidentialNavDropdown active={activeLabel === "Residential"} theme={theme} />
          <CommercialNavDropdown active={activeLabel === "Commercial"} theme={theme} />
          <RentalNavDropdown active={activeLabel === "Rental"} theme={theme} />
          {rightLinks.map((link) => (
            <NavLink key={link.label} label={link.label} href={link.href} theme={theme} />
          ))}
          <AboutNavDropdown active={activeLabel === "About"} theme={theme} />
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            href="tel:+61395559991"
            aria-label="Call us"
            className="text-white/90 transition hover:text-white"
          >
            <Phone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.5} />
          </a>
          <Link
            href="/about"
            className="whitespace-nowrap rounded-full border border-white/70 bg-white/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/20 sm:px-5 sm:text-[11px] sm:tracking-[0.16em]"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </nav>
  );
}
