"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, ArrowRight } from "lucide-react";

import adminLogo from "@/home/sandragentsBlackD1.png";
import { useAuth } from "@/hooks/use-auth";
import { adminFinanceMenu, adminMainMenu } from "@/lib/admin-nav-links";
import { countInquiriesByStatus, subscribeInquiries } from "@/lib/inquiries";
import { subscribeUsers } from "@/lib/users";
import { cn } from "@/lib/utils";

type SidebarProps = {
  collapsed?: boolean;
};

export const Sidebar = ({ collapsed = false }: SidebarProps) => {
  const rawPathname = usePathname();
  const pathname = rawPathname ?? "/";
  const { isAdmin } = useAuth();
  const [pendingUserCount, setPendingUserCount] = useState(0);
  const [newInquiryCount, setNewInquiryCount] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;
    return subscribeUsers((users) => {
      setPendingUserCount(users.filter((u) => u.status === "pending").length);
    });
  }, [isAdmin]);

  useEffect(() => {
    return subscribeInquiries((inquiries) => {
      setNewInquiryCount(countInquiriesByStatus(inquiries, "new"));
    });
  }, []);

  const mainMenu = adminMainMenu.map((item) =>
    item.href === "/admin/inquiries" && newInquiryCount > 0
      ? { ...item, badge: newInquiryCount }
      : item,
  );

  const financeMenu = adminFinanceMenu.map((item) =>
    item.href === "/admin/users" && pendingUserCount > 0
      ? { ...item, badge: pendingUserCount }
      : item,
  );

  return (
    <aside
      id="admin-sidebar"
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col overflow-hidden bg-sidebar text-sidebar-foreground transition-[width] duration-300 ease-out md:flex",
        collapsed ? "w-[72px]" : "w-[260px]",
      )}
      data-collapsed={collapsed ? "true" : "false"}
    >
      <div
        className={cn(
          "flex flex-col gap-6 overflow-hidden",
          collapsed ? "items-center p-3" : "p-5",
        )}
      >
        <Link
          href="/admin"
          className={cn(
            "shrink-0",
            collapsed ? "flex items-center justify-center" : "flex flex-col gap-1.5 px-2",
          )}
          aria-label="S&R Estate Agents admin home"
        >
          <Image
            src={adminLogo}
            alt="S&R Estate Agents"
            width={160}
            height={48}
            className={cn(
              "object-contain",
              collapsed ? "h-9 w-9" : "h-9 w-auto max-w-[180px] object-left",
            )}
            priority
          />
          {!collapsed && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">
              Admin Portal
            </span>
          )}
        </Link>

        {!collapsed && (
          <div className="relative shrink-0">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sidebar-foreground/50" />
            <input
              placeholder="Search leads, listings..."
              className="w-full rounded-xl bg-sidebar-accent py-2.5 pl-9 pr-12 text-sm outline-none placeholder:text-sidebar-foreground/40 focus:ring-2 focus:ring-primary/40"
            />
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded bg-sidebar-border px-1.5 py-0.5 text-[10px] text-sidebar-foreground/60">
              ⌘K
            </kbd>
          </div>
        )}

        <nav
          className={cn("scrollbar-hide flex-1 overflow-y-auto", collapsed ? "w-full" : "min-h-0")}
        >
          {!collapsed && (
            <div className="mb-2 px-3 text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40">
              MAIN MENU
            </div>
          )}
          <ul className={cn("space-y-1", collapsed && "flex flex-col items-center")}>
            {mainMenu.map((item) => (
              <MenuItem key={item.label} {...item} pathname={pathname} collapsed={collapsed} />
            ))}
          </ul>

          {!collapsed && (
            <div className="mb-2 mt-5 px-3 text-[10px] font-semibold tracking-[0.15em] text-sidebar-foreground/40">
              REPORTS
            </div>
          )}
          <ul className={cn("space-y-1", collapsed && "mt-1 flex flex-col items-center")}>
            {financeMenu
              .filter((item) => isAdmin || item.href !== "/admin/users")
              .map((item) => (
                <MenuItem key={item.label} {...item} pathname={pathname} collapsed={collapsed} />
              ))}
          </ul>
        </nav>

        {!collapsed && (
          <div className="relative shrink-0 overflow-hidden rounded-2xl bg-gradient-sidebar-card p-4 text-white shadow-glow">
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
        )}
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
  collapsed,
}: {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  pathname: string;
  collapsed?: boolean;
}) => {
  const isActive = isNavActive(pathname, href);

  if (collapsed) {
    return (
      <li>
        <Link
          href={href}
          title={label}
          className={cn(
            "relative flex h-11 w-11 items-center justify-center rounded-xl transition-all",
            isActive
              ? "bg-secondary text-secondary-foreground shadow-elevated"
              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground",
          )}
        >
          <Icon className="h-5 w-5" />
          {badge ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
              {badge > 9 ? "9+" : badge}
            </span>
          ) : null}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={href}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
          isActive
            ? "bg-secondary font-semibold text-secondary-foreground shadow-elevated"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground",
        )}
      >
        <Icon className="h-[18px] w-[18px] shrink-0" />
        <span className="flex-1">{label}</span>
        {badge ? (
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
            {badge}
          </span>
        ) : null}
      </Link>
    </li>
  );
};
