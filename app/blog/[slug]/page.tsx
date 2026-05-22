import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";

import { markdownComponents } from "@/components/blog/markdown-components";
import { PageFooterStack } from "@/components/page-footer-stack";
import { Badge } from "@/components/ui/badge";
import { formatArticleDate, getArticle } from "@/lib/blogs";
import { getValidImageUrl, isRemoteImage } from "@/lib/blog-images";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(decodeURIComponent(slug));
  if (!article) {
    return { title: "Article not found" };
  }

  const imageSrc = getValidImageUrl(article.imageURL);
  const ogImage = isRemoteImage(imageSrc) ? imageSrc : `${SITE_URL}${imageSrc}`;

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    alternates: { canonical: `${SITE_URL}/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${SITE_URL}/blog/${article.slug}`,
      type: "article",
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = await getArticle(decodeURIComponent(slug));
  if (!article) notFound();

  const imageSrc = getValidImageUrl(article.imageURL);

  return (
    <main className="min-h-screen bg-white text-foreground">
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>

        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="font-display mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span>{article.author.name}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
        </div>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={imageSrc}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        </div>

        <div className="mt-12 max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {article.content}
          </ReactMarkdown>
        </div>
      </article>
      <PageFooterStack metricsAlt={`${SITE_NAME} blog`} />
    </main>
  );
}
