import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";

import { getDb } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase-auth";
import type { Article, ArticleInput } from "@/types/article";

export const BLOGS_COLLECTION = "blogs";

function timestampToIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as Timestamp).toDate().toISOString();
  }
  return undefined;
}

function mapDocToArticle(id: string, data: DocumentData): Article {
  const author = data.author as Article["author"] | undefined;
  return {
    id,
    slug: String(data.slug ?? ""),
    title: String(data.title ?? ""),
    excerpt: String(data.excerpt ?? ""),
    content: String(data.content ?? ""),
    imageURL: String(data.imageURL ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: {
      name: author?.name ? String(author.name) : "S&R Estate Agents",
      avatarURL: author?.avatarURL ? String(author.avatarURL) : undefined,
    },
    date: timestampToIso(data.date) ?? new Date().toISOString(),
    createdAt: timestampToIso(data.createdAt),
    lastUpdated: timestampToIso(data.lastUpdated),
    isPopular: Boolean(data.isPopular),
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function getArticles(): Promise<Article[]> {
  if (!isFirebaseConfigured()) return [];

  const snapshot = await getDocs(
    query(collection(getDb(), BLOGS_COLLECTION), orderBy("date", "desc")),
  );
  return snapshot.docs.map((d) => mapDocToArticle(d.id, d.data()));
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (!isFirebaseConfigured()) return null;

  const decoded = decodeURIComponent(slug);
  const snapshot = await getDocs(
    query(collection(getDb(), BLOGS_COLLECTION), where("slug", "==", decoded)),
  );
  const first = snapshot.docs[0];
  if (!first) return null;
  return mapDocToArticle(first.id, first.data());
}

export type BlogFormValues = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageURL: string;
  tags: string[];
  authorName: string;
  authorAvatarURL: string;
  date: string;
  isPopular: boolean;
};

export function articleToFormValues(article: Article): BlogFormValues {
  return {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content,
    imageURL: article.imageURL,
    tags: article.tags,
    authorName: article.author.name,
    authorAvatarURL: article.author.avatarURL ?? "",
    date: article.date.slice(0, 10),
    isPopular: Boolean(article.isPopular),
  };
}

export const emptyBlogFormValues: BlogFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  imageURL: "",
  tags: [],
  authorName: "S&R Estate Agents",
  authorAvatarURL: "",
  date: new Date().toISOString().slice(0, 10),
  isPopular: false,
};

export function parseTagsInput(value: string): string[] {
  return value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export function formValuesToArticleInput(values: BlogFormValues): ArticleInput {
  const slug = values.slug.trim() || slugify(values.title);
  return {
    slug,
    title: values.title.trim(),
    excerpt: values.excerpt.trim(),
    content: values.content,
    imageURL: values.imageURL.trim(),
    tags: values.tags,
    author: {
      name: values.authorName.trim() || "S&R Estate Agents",
      avatarURL: values.authorAvatarURL.trim() || undefined,
    },
    date: new Date(values.date || Date.now()).toISOString(),
    isPopular: values.isPopular,
  };
}

export async function createBlog(values: BlogFormValues): Promise<string> {
  const input = formValuesToArticleInput(values);
  const ref = await addDoc(collection(getDb(), BLOGS_COLLECTION), {
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    imageURL: input.imageURL,
    tags: input.tags,
    author: input.author,
    isPopular: input.isPopular,
    date: values.date ? new Date(values.date) : serverTimestamp(),
    createdAt: serverTimestamp(),
    lastUpdated: serverTimestamp(),
  });
  return ref.id;
}

export async function updateBlog(id: string, values: BlogFormValues): Promise<void> {
  const input = formValuesToArticleInput(values);
  await updateDoc(doc(getDb(), BLOGS_COLLECTION, id), {
    ...input,
    date: new Date(input.date),
    lastUpdated: serverTimestamp(),
  });
}

export async function deleteBlog(id: string): Promise<void> {
  await deleteDoc(doc(getDb(), BLOGS_COLLECTION, id));
}

export function formatArticleDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getSortTimestamp(article: Article): number {
  const iso = article.lastUpdated ?? article.createdAt ?? article.date;
  return new Date(iso).getTime();
}
