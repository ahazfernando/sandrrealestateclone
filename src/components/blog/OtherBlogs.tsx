import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatArticleDate } from "@/lib/blogs";
import { getValidImageUrl } from "@/lib/blog-images";
import type { Article } from "@/types/article";

type OtherBlogsProps = {
  articles: Article[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

export function OtherBlogs({ articles, page, pageSize, onPageChange }: OtherBlogsProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / pageSize));
  const start = (page - 1) * pageSize;
  const pageArticles = articles.slice(start, start + pageSize);

  return (
    <div>
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {pageArticles.map((article) => {
          const imageSrc = getValidImageUrl(article.imageURL);
          const primaryTag = article.tags[0];
          return (
            <article
              key={article.id ?? article.slug}
              className="group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <Link href={`/blog/${article.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={imageSrc}
                    alt={article.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {article.isPopular ? (
                    <Badge className="absolute left-3 top-3 text-[10px]">Popular</Badge>
                  ) : null}
                </div>
                <div className="p-5 sm:p-6">
                  {primaryTag ? (
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {primaryTag}
                    </p>
                  ) : null}
                  <h3 className="mt-3 text-base font-semibold leading-snug text-foreground group-hover:text-muted-foreground">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatArticleDate(article.date)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
                      Read more
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {totalPages > 1 ? (
        <div className="mt-10 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
