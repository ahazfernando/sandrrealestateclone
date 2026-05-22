"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";

import adminLogo from "@/home/sandragentsBlackD1.png";
import { adminFinanceMenu, adminMainMenu, adminMenu } from "@/lib/admin-nav-links";

export const Sidebar = ({ collapsed = false }: { collapsed?: boolean }) => {
  const rawPathname = usePathname();
  const pathname = rawPathname ?? "/";

  if (collapsed) {
    return (
      <aside className="sticky top-0 hidden h-screen w-[72px] shrink-0 flex-col items-center gap-4 bg-sidebar p-4 text-sidebar-foreground lg:flex">
        <Link href="/admin" aria-label="S&R Estate Agents admin home">
          <Image
            src={adminLogo}
            alt="S&R Estate Agents"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
        </Link>
        <nav className="mt-2 flex flex-1 flex-col gap-1">
          {adminMenu.map((item) => {
            const isActive = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                title={item.label}
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <item.icon className="h-5 w-5" />
              </Link>
            );
          })}
        </nav>
      </aside>
    );
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col gap-6 bg-sidebar p-5 text-sidebar-foreground lg:flex">
      <Link href="/admin" className="flex flex-col gap-1.5 px-2" aria-label="S&R Estate Agents admin home">
        <Image
          src={adminLogo}
          alt="S&R Estate Agents"
          width={160}
          height={48}
          className="h-9 w-auto max-w-[180px] object-contain object-left"
          priority
        />
        <span className="text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">
          Admin Portal
        </span>
      </Link>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sidebar-foreground/50" />
        <input
          placeholder="Search leads, listings..."
          className="w-full rounded-xl bg-sidebar-accent py-2.5 pl-9 pr-12 text-sm outline-none placeholder:text-sidebar-foreground/40 focus:ring-2 focus:ring-primary/40"
        />
        <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded bg-sidebar-border px-1.5 py-0.5 text-[10px] text-sidebar-foreground/60">
          ⌘K
        </kbd>
      </div>

      <nav className="scrollbar-hide flex-1 overflow-y-auto">
        <div className="mb-2 px-3 text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40">
          MAIN MENU
        </div>
        <ul className="space-y-1">
          {adminMainMenu.map((item) => (
            <MenuItem key={item.label} {...item} pathname={pathname} />
          ))}
        </ul>

        <div className="mb-2 mt-5 px-3 text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40">
          REPORTS
        </div>
        <ul className="space-y-1">
          {adminFinanceMenu.map((item) => (
            <MenuItem key={item.label} {...item} pathname={pathname} />
          ))}
        </ul>
      </nav>

      <div className="relative overflow-hidden rounded-2xl bg-gradient-sidebar-card p-4 text-white shadow-glow">
        <div className="text-[10px] uppercase tracking-wider opacity-80">Next inspection</div>
        <div className="mt-1 text-base font-bold">4-bed Hampton Residence</div>
        <div className="mt-0.5 text-xs opacity-80">Tomorrow · 10:00 AM · Bayside, VIC</div>
        <div className="mt-3 flex items-center gap-1.5">
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] backdrop-blur">
            For Sale
          </span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] backdrop-blur">
            Confirmed
          </span>
        </div>
        <Link
          href="/admin/inquiries"
          className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary transition-transform hover:scale-105"
          aria-label="View inquiries"
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
};

function isNavActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const MenuItem = ({
  label,
  icon: Icon,
  href,
  badge,
  pathname,
}: {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  pathname: string;
}) => {
  const isActive = isNavActive(pathname, href);
  return (
    <li>
      <Link
        href={href}
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
          isActive
            ? "bg-primary font-semibold text-primary-foreground shadow-glow"
            : "text-sidebar-foreground hover:bg-sidebar-accent"
        }`}
      >
        <Icon className="h-[18px] w-[18px]" />
        <span className="flex-1">{label}</span>
        {badge ? (
          <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-secondary-foreground">
            {badge}
          </span>
        ) : null}
      </Link>
    </li>
  );
};
