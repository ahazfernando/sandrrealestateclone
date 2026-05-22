import Link from "next/link";
import { ExternalLink } from "lucide-react";

type AdminPageHeaderProps = {
  title: string;
  description: string;
  publicHref?: string;
  publicLabel?: string;
};

export function AdminPageHeader({
  title,
  description,
  publicHref,
  publicLabel = "Open public form",
}: AdminPageHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground md:text-base">{description}</p>
      </div>
      {publicHref ? (
        <Link
          href={publicHref}
          target="_blank"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:opacity-90"
        >
          {publicLabel}
          <ExternalLink className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
