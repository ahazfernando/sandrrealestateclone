import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

interface ListingsHeaderProps {
  title: string;
  description: string;
  productCount: number;
}

export function ListingsHeader({ title, description, productCount }: ListingsHeaderProps) {
  return (
    <header className="border-b border-border bg-white pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14">
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10">
        <nav className="mb-4 flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/50" aria-hidden />
          <Link
            href="/for-sale"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Residential
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/50" aria-hidden />
          <span className="font-medium text-foreground">{title}</span>
        </nav>

        <Link
          href="/"
          className="group mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Home
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Residential Listings
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              {title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              {description}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-border bg-muted/50 px-6 py-4 text-center lg:text-right">
            <p className="font-display text-3xl font-bold text-foreground">{productCount}</p>
            <p className="text-sm text-muted-foreground">Properties Available</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Premium locations", "Expert guidance", "Transparent process"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-white px-3 py-1.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
