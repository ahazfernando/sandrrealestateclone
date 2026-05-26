import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  MessageSquare,
  ClipboardList,
  Home,
  Building2,
  KeyRound,
  FileText,
  Store,
  BarChart3,
  Settings,
  Newspaper,
  Users,
  HelpCircle,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  icon: LucideIcon;
  href: string;
  badge?: number;
  /** Public site form/page to preview submissions */
  publicHref?: string;
};

export const adminMainMenu: AdminNavItem[] = [
  { label: "Dashboard Overview", icon: LayoutDashboard, href: "/admin" },
  {
    label: "Inquiries",
    icon: MessageSquare,
    href: "/admin/inquiries",
  },
  {
    label: "Residential Appraisal",
    icon: ClipboardList,
    href: "/admin/appraisals/residential",
    publicHref: "/request-appraisal",
  },
  {
    label: "Sell With Us",
    icon: Home,
    href: "/admin/leads/sell",
    publicHref: "/sell-with-us",
  },
  {
    label: "Lease With Us",
    icon: KeyRound,
    href: "/admin/leads/lease",
    publicHref: "/lease-with-us",
  },
  {
    label: "Rental Appraisal",
    icon: FileText,
    href: "/admin/appraisals/rental",
    publicHref: "/rental/request-appraisal",
  },
  {
    label: "Commercial Appraisal",
    icon: Building2,
    href: "/admin/appraisals/commercial",
    publicHref: "/commercial/request-appraisal",
  },
  {
    label: "Commercial Inquiries",
    icon: Store,
    href: "/admin/leads/commercial",
    publicHref: "/commercial/sell-with-us",
  },
  {
    label: "Residential Properties For Sale",
    icon: Home,
    href: "/admin/listings/residential",
    publicHref: "/for-sale",
  },
  {
    label: "Commercial For Sale",
    icon: Building2,
    href: "/admin/listings/commercial",
    publicHref: "/commercial/for-sale",
  },
  {
    label: "Rental For Lease",
    icon: KeyRound,
    href: "/admin/listings/rental",
    publicHref: "/for-lease",
  },
  {
    label: "Blog",
    icon: Newspaper,
    href: "/admin/blog",
    publicHref: "/blog",
  },
  {
    label: "Off Market FAQ",
    icon: HelpCircle,
    href: "/admin/off-market-faq",
    publicHref: "/off-market",
  },
];

export const adminFinanceMenu: AdminNavItem[] = [
  { label: "User Management", icon: Users, href: "/admin/users" },
  { label: "Reports", icon: BarChart3, href: "/admin/reports" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
];

export const adminMenu = [...adminMainMenu, ...adminFinanceMenu];
