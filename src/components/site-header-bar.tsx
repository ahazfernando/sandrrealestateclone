import { User } from "lucide-react";

import { ContactUsButton } from "@/components/contact-us-button";
import { SiteLogo } from "@/components/site-logo";
import { SiteNavLinks } from "@/components/site-nav-links";
import { cn } from "@/lib/utils";

type SiteHeaderBarProps = {
  activeHref?: string;
  className?: string;
  innerClassName?: string;
};

export function SiteHeaderBar({ activeHref = "/", className, innerClassName }: SiteHeaderBarProps) {
  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-screen-2xl rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-sm backdrop-blur-md md:px-6",
          innerClassName,
        )}
      >
        <nav className="flex items-center justify-between gap-4">
          <SiteLogo height={32} className="shrink-0 md:[&_img]:!h-9" />

          <div className="flex items-center gap-6 md:gap-8">
            <SiteNavLinks className="hidden md:flex" activeHref={activeHref} />
            <ContactUsButton />
            <button
              type="button"
              aria-label="Account"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:bg-muted"
            >
              <User className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
