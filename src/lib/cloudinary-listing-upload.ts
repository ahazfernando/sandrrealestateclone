import { auth } from "@/lib/firebase-auth";

const MAX_LISTING_IMAGES = 20;

export async function uploadListingImagesToCloudinary(
  files: File[],
  existingCount = 0,
): Promise<string[]> {
  if (files.length === 0) return [];
  if (existingCount + files.length > MAX_LISTING_IMAGES) {
    throw new Error(`You can upload up to ${MAX_LISTING_IMAGES} images per property.`);
  }

  const user = auth.currentUser;
  if (!user) {
    throw new Error("You must be signed in to upload images.");
  }

  const token = await user.getIdToken();
  const body = new FormData();
  for (const file of files) {
    body.append("files", file);
  }

  const res = await fetch("/api/admin/upload-listing-images", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body,
  });

  const data = (await res.json()) as { urls?: string[]; error?: string };

  if (!res.ok || !data.urls) {
    throw new Error(data.error ?? "Image upload failed.");
  }

  return data.urls;
}
