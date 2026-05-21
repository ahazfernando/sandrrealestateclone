"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { navActiveDotClass, navTriggerClass } from "@/lib/nav-link-styles";
import type { NavTheme } from "@/lib/nav-link-styles";
import { residentialNavLinks } from "@/lib/residential-nav-links";
import { cn } from "@/lib/utils";

const CLOSE_DELAY_MS = 220;

type ResidentialNavDropdownProps = {
  active?: boolean;
  className?: string;
  theme?: NavTheme;
};

export function ResidentialNavDropdown({
  active,
  className,
  theme = "dark",
}: ResidentialNavDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  const handleOpen = () => {
    clearCloseTimeout();
    setOpen(true);
  };

  useEffect(() => {
    return () => clearCloseTimeout();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      onMouseEnter={handleOpen}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={navTriggerClass(theme, active)}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          clearCloseTimeout();
          setOpen((prev) => !prev);
        }}
      >
        Residential
        {active && (
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full",
              navActiveDotClass(theme),
            )}
          />
        )}
      </button>

      {open && (
        <div
          className="absolute left-1/2 top-full z-[110] min-w-[15.5rem] -translate-x-1/2 pt-2"
          onMouseEnter={handleOpen}
          onMouseLeave={scheduleClose}
        >
          <div className="overflow-hidden rounded-lg border border-white/25 bg-white/92 shadow-xl backdrop-blur-md">
            <ul className="py-1">
              {residentialNavLinks.map((link, index) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a1a1a] transition hover:bg-black/5",
                      index < residentialNavLinks.length - 1 && "border-b border-black/8",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
