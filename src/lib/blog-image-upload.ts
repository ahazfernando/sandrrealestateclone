export const BLOG_IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
export const BLOG_IMAGE_EXTENSIONS_LABEL = "JPEG, PNG, and WebP";
export const BLOG_IMAGE_MAX_BYTES = 10 * 1024 * 1024;

export function validateBlogImageFile(file: File): string | null {
  const allowed = BLOG_IMAGE_ACCEPT.split(",");
  if (!allowed.includes(file.type)) {
    return `Use ${BLOG_IMAGE_EXTENSIONS_LABEL} images only.`;
  }
  if (file.size > BLOG_IMAGE_MAX_BYTES) {
    return "Image must be 10 MB or smaller.";
  }
  return null;
}
