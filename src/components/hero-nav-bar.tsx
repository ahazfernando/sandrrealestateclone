"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import { ResidentialNavDropdown } from "@/components/residential-nav-dropdown";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 24;

const leftLinks = [
  { label: "Commercial", href: "/commercial" },
  { label: "Rental", href: "/#properties" },
] as const;

const rightLinks = [
  { label: "Articles", href: "/#blogs" },
  { label: "Projects", href: "/#properties" },
  { label: "About", href: "/about" },
] as const;

type ActiveLabel = "Residential" | "Commercial" | "Rental" | "About";

type HeroNavBarProps = {
  activeLabel?: ActiveLabel;
  className?: string;
  /** Always show the solid dark background (e.g. property detail pages). */
  solid?: boolean;
};

function NavLink({ label, href, active }: { label: string; href: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] text-white/90 transition hover:text-white sm:text-sm sm:tracking-[0.18em] md:text-[15px]",
        active && "text-white",
      )}
    >
      {label}
      {active && (
        <span
          aria-hidden
          className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white"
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
    if (solid) return;

    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  const showSolid = solid || scrolled;

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex w-full items-center justify-center px-5 py-5 transition-all duration-300 sm:px-8 lg:px-12 lg:py-6",
        showSolid ? "bg-black/90 shadow-md backdrop-blur-md" : "bg-transparent",
        className,
      )}
    >
      <div className="flex items-center gap-4 sm:gap-5 md:gap-6 lg:gap-7">
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <ResidentialNavDropdown active={activeLabel === "Residential"} />
          {leftLinks.map((link) => (
            <NavLink
              key={link.label}
              label={link.label}
              href={link.href}
              active={activeLabel === link.label}
            />
          ))}
        </div>

        <Link
          href="/"
          className="relative shrink-0 transition opacity-90 hover:opacity-100"
          aria-label="S&R Estate Agents home"
        >
          <Image
            src={navLogo}
            alt="S&R Estate Agents"
            width={48}
            height={48}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10 md:h-11 md:w-11"
            priority
          />
        </Link>

        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          {rightLinks.map((link) => (
            <NavLink
              key={link.label}
              label={link.label}
              href={link.href}
              active={activeLabel === link.label}
            />
          ))}
        </div>
      </div>

      <div className="absolute right-5 top-1/2 flex -translate-y-1/2 items-center gap-3 sm:right-8 sm:gap-4 lg:right-12">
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
    </nav>
  );
}
