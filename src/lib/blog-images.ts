const DEFAULT_BLOG_IMAGE = "/blogs/default.webp";

export function getValidImageUrl(imageURL?: string | null): string {
  const raw = imageURL?.trim();
  if (!raw) return DEFAULT_BLOG_IMAGE;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return raw;
    }
  } catch {
    // not absolute
  }

  if (raw.startsWith("/")) return raw;
  return `/blogs/${raw}`;
}

export function isRemoteImage(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}
