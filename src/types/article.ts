export type ArticleAuthor = {
  name: string;
  avatarURL?: string;
};

export type Article = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageURL: string;
  tags: string[];
  author: ArticleAuthor;
  date: string;
  createdAt?: string;
  lastUpdated?: string;
  isPopular?: boolean;
};

export type ArticleInput = Omit<Article, "id" | "createdAt" | "lastUpdated">;
