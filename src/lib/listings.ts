import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";

import { defaultPriceDisplay, parseFeaturesInput, slugifyListing } from "@/lib/listing-mappers";
import { getDb } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase-auth";
import type {
  ListingCategory,
  ListingFormValues,
  ListingRecord,
  ListingStatus,
} from "@/types/listing";

export const LISTINGS_COLLECTION = "listings";

function timestampToDate(value: Timestamp | null | undefined): Date | null {
  if (!value) return null;
  return value.toDate();
}

function mapListingDoc(id: string, data: DocumentData): ListingRecord {
  const imageUrls = Array.isArray(data.imageUrls) ? data.imageUrls.map(String).filter(Boolean) : [];

  return {
    id,
    category: data.category as ListingCategory,
    slug: String(data.slug ?? id),
    title: String(data.title ?? ""),
    type: String(data.type ?? "For Sale"),
    location: String(data.location ?? ""),
    address: String(data.address ?? ""),
    state: String(data.state ?? "VIC"),
    city: String(data.city ?? ""),
    beds: Number(data.beds ?? 0),
    baths: Number(data.baths ?? 0),
    parking: Number(data.parking ?? 0),
    garage: Number(data.garage ?? 0),
    sqm: Number(data.sqm ?? 0),
    landSqm: Number(data.landSqm ?? 0),
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    description: String(data.description ?? ""),
    imageUrls,
    priceValue: Number(data.priceValue ?? 0),
    priceDisplay: String(data.priceDisplay ?? ""),
    areaSafetyScore: Number(data.areaSafetyScore ?? 4),
    status: (data.status as ListingStatus) ?? "published",
    checkInDisplay: data.checkInDisplay ? String(data.checkInDisplay) : undefined,
    checkOutDisplay: data.checkOutDisplay ? String(data.checkOutDisplay) : undefined,
    maxGuests: data.maxGuests != null ? Number(data.maxGuests) : undefined,
    cancellationNonRefundable: data.cancellationNonRefundable
      ? String(data.cancellationNonRefundable)
      : undefined,
    cancellationRefundable: data.cancellationRefundable
      ? String(data.cancellationRefundable)
      : undefined,
    cancellationRefundableNote: data.cancellationRefundableNote
      ? String(data.cancellationRefundableNote)
      : undefined,
    bookingUrgencyMessage: data.bookingUrgencyMessage
      ? String(data.bookingUrgencyMessage)
      : undefined,
    locationTagline: data.locationTagline ? String(data.locationTagline) : undefined,
    createdAt: timestampToDate(data.createdAt as Timestamp | undefined),
    updatedAt: timestampToDate(data.updatedAt as Timestamp | undefined),
  };
}

function formToFirestorePayload(category: ListingCategory, form: ListingFormValues) {
  const slug = form.slug.trim() || slugifyListing(form.title);
  const features = parseFeaturesInput(form.features);
  const priceDisplay = form.priceDisplay.trim() || defaultPriceDisplay(category, form.priceValue);

  return {
    category,
    slug,
    title: form.title.trim(),
    type: form.type.trim(),
    location: form.location.trim(),
    address: form.address.trim().toUpperCase(),
    state: form.state.trim().toUpperCase(),
    city: form.city.trim().toLowerCase(),
    beds: Number(form.beds) || 0,
    baths: Number(form.baths) || 0,
    parking: Number(form.parking) || 0,
    garage: Number(form.garage) || 0,
    sqm: Number(form.sqm) || 0,
    landSqm: Number(form.landSqm) || 0,
    features,
    description: form.description.trim(),
    imageUrls: form.imageUrls.slice(0, 20),
    priceValue: Number(form.priceValue) || 0,
    priceDisplay,
    areaSafetyScore: Math.min(5, Math.max(1, Number(form.areaSafetyScore) || 4)),
    status: form.status,
    checkInDisplay: form.checkInDisplay.trim() || null,
    checkOutDisplay: form.checkOutDisplay.trim() || null,
    maxGuests: Number(form.maxGuests) || null,
    cancellationNonRefundable: form.cancellationNonRefundable.trim() || null,
    cancellationRefundable: form.cancellationRefundable.trim() || null,
    cancellationRefundableNote: form.cancellationRefundableNote.trim() || null,
    bookingUrgencyMessage: form.bookingUrgencyMessage.trim() || null,
    locationTagline: form.locationTagline.trim() || null,
    updatedAt: serverTimestamp(),
  };
}

export async function fetchListingsByCategory(
  category: ListingCategory,
  includeDrafts = false,
): Promise<ListingRecord[]> {
  if (!isFirebaseConfigured()) return [];

  const snapshot = await getDocs(
    query(collection(getDb(), LISTINGS_COLLECTION), where("category", "==", category)),
  );
  let rows = snapshot.docs.map((d) => mapListingDoc(d.id, d.data()));
  if (!includeDrafts) {
    rows = rows.filter((r) => r.status === "published");
  }
  return rows.sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
}

export async function fetchListingBySlug(slug: string): Promise<ListingRecord | undefined> {
  if (!isFirebaseConfigured()) return undefined;

  const snapshot = await getDocs(
    query(collection(getDb(), LISTINGS_COLLECTION), where("slug", "==", slug), limit(1)),
  );
  const docSnap = snapshot.docs[0];
  return docSnap ? mapListingDoc(docSnap.id, docSnap.data()) : undefined;
}

export async function fetchListingById(id: string): Promise<ListingRecord | undefined> {
  if (!isFirebaseConfigured()) return undefined;
  const snap = await getDoc(doc(getDb(), LISTINGS_COLLECTION, id));
  if (!snap.exists()) return undefined;
  return mapListingDoc(snap.id, snap.data());
}

export function subscribeListingsByCategory(
  category: ListingCategory,
  onData: (listings: ListingRecord[]) => void,
  onError?: (error: Error) => void,
  includeDrafts = true,
): () => void {
  return onSnapshot(
    query(collection(getDb(), LISTINGS_COLLECTION), where("category", "==", category)),
    (snapshot) => {
      let rows = snapshot.docs.map((d) => mapListingDoc(d.id, d.data()));
      if (!includeDrafts) {
        rows = rows.filter((r) => r.status === "published");
      }
      rows.sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
      onData(rows);
    },
    (err) => onError?.(err),
  );
}

export async function createListing(
  category: ListingCategory,
  form: ListingFormValues,
): Promise<string> {
  const payload = formToFirestorePayload(category, form);
  const ref = await addDoc(collection(getDb(), LISTINGS_COLLECTION), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateListing(
  id: string,
  category: ListingCategory,
  form: ListingFormValues,
) {
  await updateDoc(doc(getDb(), LISTINGS_COLLECTION, id), formToFirestorePayload(category, form));
}

export async function deleteListing(id: string) {
  await deleteDoc(doc(getDb(), LISTINGS_COLLECTION, id));
}
