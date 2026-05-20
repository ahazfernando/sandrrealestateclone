import Link from "next/link";

import { cn } from "@/lib/utils";

export const siteNavLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "#properties" },
  { label: "About Us", href: "/about" },
  { label: "Blogs", href: "#blogs" },
] as const;

type SiteNavLinksProps = {
  className?: string;
  linkClassName?: string;
  activeHref?: string;
};

export function SiteNavLinks({ className, linkClassName, activeHref = "/" }: SiteNavLinksProps) {
  return (
    <div className={cn("flex items-center gap-8 text-sm text-muted-foreground", className)}>
      {siteNavLinks.map(({ label, href }) => (
        <Link
          key={label}
          href={href}
          className={cn(
            "transition-colors hover:text-foreground",
            href === activeHref && "text-foreground",
            linkClassName,
          )}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
