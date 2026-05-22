import { getFirestore, type Firestore } from "firebase/firestore";

import { app } from "@/lib/firebase";

let db: Firestore | undefined;

export function getDb(): Firestore {
  if (!db) {
    db = getFirestore(app);
  }
  return db;
}
