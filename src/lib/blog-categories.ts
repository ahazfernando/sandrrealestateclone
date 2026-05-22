export const BLOG_CATEGORY_ALL = "All";

export const BLOG_CATEGORIES = [
  BLOG_CATEGORY_ALL,
  "Market Insight",
  "Selling Guide",
  "Commercial",
  "Rental",
  "Property Management",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const categoryToTags: Record<string, string[]> = {
  "Market Insight": ["market insight", "market"],
  "Selling Guide": ["selling guide", "selling"],
  Commercial: ["commercial"],
  Rental: ["rental", "leasing"],
  "Property Management": ["property management", "management"],
};

export function articleMatchesCategory(tags: string[], category: string): boolean {
  if (category === BLOG_CATEGORY_ALL) return true;
  const needles = categoryToTags[category];
  if (!needles?.length) return true;
  const normalized = tags.map((t) => t.toLowerCase());
  return needles.some((needle) => normalized.some((tag) => tag.includes(needle)));
}
