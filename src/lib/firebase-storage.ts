import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getStorage } from "firebase/storage";

import { app } from "@/lib/firebase";

const storage = getStorage(app);

export async function uploadBlogImage(file: File): Promise<string> {
  const safeName = file.name.replace(/[^\w.-]/g, "_");
  const path = `blogs/${Date.now()}-${safeName}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
