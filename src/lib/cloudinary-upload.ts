import { validateBlogImageFile } from "@/lib/blog-image-upload";
import { auth } from "@/lib/firebase-auth";

export async function uploadBlogImageToCloudinary(file: File): Promise<string> {
  const validationError = validateBlogImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const user = auth.currentUser;
  if (!user) {
    throw new Error("You must be signed in to upload images.");
  }

  const token = await user.getIdToken();
  const body = new FormData();
  body.append("file", file);

  const res = await fetch("/api/admin/upload-image", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body,
  });

  const data = (await res.json()) as { url?: string; error?: string };

  if (!res.ok || !data.url) {
    throw new Error(data.error ?? "Image upload failed.");
  }

  return data.url;
}
