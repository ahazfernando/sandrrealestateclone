"use client";

import { useMemo, useState } from "react";

import { MostRecentBlog } from "@/components/blog/MostRecentBlog";
import { OtherBlogs } from "@/components/blog/OtherBlogs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { articleMatchesCategory, BLOG_CATEGORIES, BLOG_CATEGORY_ALL } from "@/lib/blog-categories";
import { getSortTimestamp } from "@/lib/blogs";
import type { Article } from "@/types/article";

type BlogPageClientProps = {
  allArticles: Article[];
};

const PAGE_SIZE = 6;

export function BlogPageClient({ allArticles }: BlogPageClientProps) {
  const [category, setCategory] = useState(BLOG_CATEGORY_ALL);
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const list = allArticles.filter((a) => articleMatchesCategory(a.tags, category));
    return [...list].sort((a, b) => {
      const diff = getSortTimestamp(b) - getSortTimestamp(a);
      return sort === "newest" ? diff : -diff;
    });
  }, [allArticles, category, sort]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Blog
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Insights from our team
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Select
              value={category}
              onValueChange={(v) => {
                setCategory(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {BLOG_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={sort}
              onValueChange={(v) => {
                setSort(v as "newest" | "oldest");
                setPage(1);
              }}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest first</SelectItem>
                <SelectItem value="oldest">Oldest first</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">
            No articles yet. Check back soon or publish from the admin dashboard.
          </p>
        ) : (
          <div className="mt-12 space-y-12">
            {featured ? <MostRecentBlog article={featured} /> : null}
            {rest.length > 0 ? (
              <OtherBlogs articles={rest} page={page} pageSize={PAGE_SIZE} onPageChange={setPage} />
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
