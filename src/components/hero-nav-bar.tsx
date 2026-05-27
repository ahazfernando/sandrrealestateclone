"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useNavScrolled, usePastHero } from "@/hooks/use-nav-scrolled";
import { Menu, Phone, X } from "lucide-react";

import navLogo from "@/logo/RealEstateAgentsLogoPrimary 1.png";
import navLogoDark from "@/logo/S&REstateAgentsLogoD1Z1.png";
import { AboutNavDropdown } from "@/components/about-nav-dropdown";
// import { CommercialNavDropdown } from "@/components/commercial-nav-dropdown";
import { RentalNavDropdown } from "@/components/rental-nav-dropdown";
import { ResidentialNavDropdown } from "@/components/residential-nav-dropdown";
import { aboutNavLinks } from "@/lib/about-nav-links";
// import { commercialNavLinks } from "@/lib/commercial-nav-links";
import { navActiveDotClass, navTriggerClass } from "@/lib/nav-link-styles";
import type { NavTheme } from "@/lib/nav-link-styles";
import { rentalNavLinks } from "@/lib/rental-nav-links";
import { residentialNavLinks } from "@/lib/residential-nav-links";
import { cn } from "@/lib/utils";

const offMarketLink = { label: "Off Market", href: "/off-market" } as const;

const rightLinks = [{ label: "Blog", href: "/blog" }] as const;

function isNavPathActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const mobileNavSections = [
  { label: "Residential" as const, links: residentialNavLinks },
  // { label: "Commercial" as const, links: commercialNavLinks },
  { label: "Lease" as const, links: rentalNavLinks },
  { label: "About" as const, links: aboutNavLinks },
];

type ActiveLabel = "Residential" | "Commercial" | "Lease" | "About";

type HeroNavBarProps = {
  activeLabel?: ActiveLabel;
  className?: string;
  /** Always show the solid dark background (e.g. property detail pages). */
  solid?: boolean;
  /** When set, also show solid bg once this hero element scrolls out of view. */
  heroId?: string;
  /** Override the default nav logo (e.g. home page branding). */
  logo?: StaticImageData;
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
  heroId,
  logo = navLogo,
}: HeroNavBarProps) {
  const navRef = useRef<HTMLElement>(null);
  const scrolled = useNavScrolled();
  const pastHero = usePastHero(heroId);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<ActiveLabel | null>(null);

  const showSolidBg = solid || scrolled || pastHero;

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const applyBackground = () => {
      const hero = heroId ? document.getElementById(heroId) : null;
      const heroPast = hero ? hero.getBoundingClientRect().bottom <= 0 : false;
      const isSolid = solid || window.scrollY > 8 || heroPast;
      nav.style.backgroundColor = isSolid ? "#000000" : "transparent";
      nav.dataset.scrolled = isSolid ? "true" : "false";
    };

    applyBackground();
    window.addEventListener("scroll", applyBackground, { passive: true });
    window.addEventListener("resize", applyBackground, { passive: true });
    return () => {
      window.removeEventListener("scroll", applyBackground);
      window.removeEventListener("resize", applyBackground);
    };
  }, [solid, heroId]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      setExpandedSection(activeLabel);
    } else {
      setExpandedSection(null);
    }
  }, [mobileOpen, activeLabel]);

  const theme: NavTheme = "dark";
  const pathname = usePathname();
  const offMarketActive = isNavPathActive(pathname, offMarketLink.href);
  const rightLinkActive =
    offMarketActive || rightLinks.some((link) => isNavPathActive(pathname, link.href));

  return (
    <nav
      ref={navRef}
      data-scrolled={showSolidBg ? "true" : "false"}
      className={cn(
        "hero-site-nav fixed inset-x-0 top-0 z-[100] flex w-full items-center justify-between gap-4 px-5 py-4 transition-[background-color,box-shadow] duration-300 sm:px-8 lg:px-12 lg:py-5",
        solid && "hero-site-nav--solid",
        showSolidBg ? "shadow-md" : "bg-transparent",
        className,
      )}
    >
      <Link
        href="/"
        className="relative shrink-0 transition opacity-90 hover:opacity-100"
        aria-label="S&R Estate Agents home"
      >
        <Image
          src={logo}
          alt="S&R Estate Agents"
          width={160}
          height={48}
          className="h-8 w-auto object-contain object-left sm:h-9 md:h-10"
          priority
        />
      </Link>

      <div className="ml-auto flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-8">
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <ResidentialNavDropdown
            active={!rightLinkActive && activeLabel === "Residential"}
            theme={theme}
          />
          <NavLink
            label={offMarketLink.label}
            href={offMarketLink.href}
            theme={theme}
            active={offMarketActive}
          />
          {/* <CommercialNavDropdown
            active={!rightLinkActive && activeLabel === "Commercial"}
            theme={theme}
          /> */}
          <RentalNavDropdown active={!rightLinkActive && activeLabel === "Lease"} theme={theme} />
          {rightLinks.map((link) => (
            <NavLink
              key={link.label}
              label={link.label}
              href={link.href}
              theme={theme}
              active={isNavPathActive(pathname, link.href)}
            />
          ))}
          <AboutNavDropdown active={!rightLinkActive && activeLabel === "About"} theme={theme} />
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 md:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <a
          href="tel:+61395559991"
          aria-label="Call us"
          className="text-white/90 transition hover:text-white"
        >
          <Phone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.5} />
        </a>
        <Link
          href="/#contact"
          className="hidden whitespace-nowrap rounded-full border border-white/70 bg-white/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-white/20 sm:inline-flex sm:px-5 sm:text-[11px] sm:tracking-[0.16em]"
        >
          Book a Consultation
        </Link>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[110] md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/80"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(100vw,20rem)] flex-col overflow-y-auto border-l border-border bg-background shadow-xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Image
                src={navLogoDark}
                alt="S&R Estate Agents"
                width={140}
                height={42}
                className="h-8 w-auto object-contain object-left"
              />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full text-foreground transition hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4" aria-label="Mobile">
              {mobileNavSections.map((section, index) => {
                const isOpen = expandedSection === section.label;

                return (
                  <div key={section.label}>
                    <div className="border-b border-border/60">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedSection(isOpen ? null : section.label)}
                        className="flex w-full cursor-pointer items-center justify-between px-2 py-3.5 text-sm font-medium uppercase tracking-[0.14em] text-foreground"
                      >
                        {section.label}
                        <span
                          className={cn("text-muted-foreground transition", isOpen && "rotate-45")}
                        >
                          +
                        </span>
                      </button>
                      {isOpen ? (
                        <ul className="space-y-0.5 pb-3 pl-2">
                          {section.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-2 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    {index === 0 ? (
                      <div className="border-b border-border/60 px-2 py-3.5">
                        <Link
                          href={offMarketLink.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "text-sm font-medium uppercase tracking-[0.14em] text-foreground",
                            offMarketActive && "text-primary",
                          )}
                        >
                          {offMarketLink.label}
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {rightLinks.map((link) => (
                <div key={link.href} className="border-b border-border/60 px-2 py-3.5">
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "text-sm font-medium uppercase tracking-[0.14em] text-foreground",
                      isNavPathActive(pathname, link.href) && "text-primary",
                    )}
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-border p-5">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Book a Consultation
              </Link>
              <a
                href="tel:+61395559991"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                Call 03 9555 9991
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
