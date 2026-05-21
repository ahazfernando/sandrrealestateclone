import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import articleOne from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import articleTwo from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";
import articleThree from "@/assets/commercialpage/CommercialPropertyIMageD1.jpg";

const articles = [
  {
    image: articleOne,
    category: "Market Insight",
    title: "Melbourne's premium suburbs: what buyers are prioritising in 2026",
    date: "12 May 2026",
  },
  {
    image: articleTwo,
    category: "Selling Guide",
    title: "How to prepare your home for a successful auction campaign",
    date: "3 May 2026",
  },
  {
    image: articleThree,
    category: "Commercial",
    title: "Office demand rebounds in the CBD: opportunities for investors",
    date: "28 Apr 2026",
  },
] as const;

const mediaFeatures = [
  {
    outlet: "The Australian",
    title: "S&R Estate Agents named among Victoria's rising boutique agencies",
    date: "April 2026",
  },
  {
    outlet: "Domain",
    title: "Featured listing: Modern luxury residence in Brighton",
    date: "March 2026",
  },
  {
    outlet: "Real Estate Business",
    title: "Founders on building trust in a shifting luxury market",
    date: "February 2026",
  },
] as const;

type ArticlesGridSectionProps = {
  variant?: "articles" | "media";
};

export function ArticlesGridSection({ variant = "articles" }: ArticlesGridSectionProps) {
  if (variant === "media") {
    return (
      <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            In the Media
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Press &amp; recognition
          </h2>
          <ul className="mt-12 divide-y divide-border">
            {mediaFeatures.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {item.outlet}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-foreground sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <span className="text-sm text-muted-foreground">{item.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          Articles
        </p>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Insights from our team
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group overflow-hidden rounded-2xl border border-border bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {article.category}
                </p>
                <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                  {article.title}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                  <Link
                    href="/articles"
                    className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition hover:text-muted-foreground"
                  >
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
