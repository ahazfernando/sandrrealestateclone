import { NextResponse } from "next/server";

import { BLOG_IMAGE_MAX_BYTES } from "@/lib/blog-image-upload";
import { isCloudinaryConfigured, uploadImageToCloudinary } from "@/lib/cloudinary";
import { verifyFirebaseIdToken } from "@/lib/verify-firebase-token";

const LISTINGS_FOLDER = "sandre-listings";
const MAX_IMAGES = 20;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export const runtime = "nodejs";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await verifyFirebaseIdToken(token);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json({ error: "Cloudinary is not configured." }, { status: 503 });
  }

  const formData = await request.formData();
  const files = formData.getAll("files").filter((f): f is File => f instanceof File);

  if (files.length === 0) {
    return NextResponse.json({ error: "No files provided." }, { status: 400 });
  }

  if (files.length > MAX_IMAGES) {
    return NextResponse.json(
      { error: `Maximum ${MAX_IMAGES} images per upload.` },
      { status: 400 },
    );
  }

  const urls: string[] = [];

  try {
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json({ error: "Invalid image type." }, { status: 400 });
      }
      if (file.size > BLOG_IMAGE_MAX_BYTES) {
        return NextResponse.json(
          { error: "Each image must be 10 MB or smaller." },
          { status: 400 },
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const { url } = await uploadImageToCloudinary(buffer, file.name, LISTINGS_FOLDER);
      urls.push(url);
    }

    return NextResponse.json({ urls });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
