import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { formatArticleDate } from "@/lib/blogs";
import { getValidImageUrl } from "@/lib/blog-images";
import type { Article } from "@/types/article";

type MostRecentBlogProps = {
  article: Article;
};

export function MostRecentBlog({ article }: MostRecentBlogProps) {
  const imageSrc = getValidImageUrl(article.imageURL);
  const primaryTag = article.tags[0];

  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:grid-cols-2"
    >
      <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
        <Image
          src={imageSrc}
          alt={article.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        {article.isPopular ? <Badge className="absolute left-4 top-4">Most Popular</Badge> : null}
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        {primaryTag ? (
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {primaryTag}
          </p>
        ) : null}
        <h2 className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground transition group-hover:text-muted-foreground sm:text-3xl">
          {article.title}
        </h2>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {article.excerpt}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">{formatArticleDate(article.date)}</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
            Read article
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
