import {
  addDoc,
  collection,
  doc,
  getCountFromServer,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  writeBatch,
  type DocumentData,
} from "firebase/firestore";

import { SAMPLE_INQUIRIES, seedRecordToFirestoreDoc } from "@/lib/seed-inquiries-data";

import { getDb } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase-auth";

export const INQUIRIES_COLLECTION = "inquiries";

export type InquirySource =
  | "consultation"
  | "residential-appraisal"
  | "sell-with-us"
  | "lease-with-us"
  | "commercial-appraisal"
  | "commercial-sell"
  | "rental-appraisal"
  | "property-management"
  | "off-market";

export type InquiryStatus = "new" | "contacted" | "quoted" | "confirmed" | "lost";

export const INQUIRY_SOURCE_LABELS: Record<InquirySource, string> = {
  consultation: "Homepage Consultation",
  "residential-appraisal": "Residential Appraisal",
  "sell-with-us": "Sell With Us",
  "lease-with-us": "Lease With Us",
  "commercial-appraisal": "Commercial Appraisal",
  "commercial-sell": "Commercial Sell",
  "rental-appraisal": "Rental Appraisal",
  "property-management": "Property Management",
  "off-market": "Off Market Register",
};

export type InquiryInput = {
  source: InquirySource;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  suburb?: string;
  message?: string;
  propertyInterest?: string;
  pagePath?: string;
};

export type InquiryRecord = InquiryInput & {
  id: string;
  sourceLabel: string;
  status: InquiryStatus;
  createdAt: Date | null;
};

function trimOptional(value: FormDataEntryValue | null): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}

export function inquiryFromFormData(
  form: HTMLFormElement,
  source: InquirySource,
  pagePath?: string,
): InquiryInput {
  const data = new FormData(form);
  return {
    source,
    fullName: String(data.get("fullName") ?? data.get("name") ?? "").trim(),
    email: String(data.get("email") ?? "").trim(),
    phone: trimOptional(data.get("phone")),
    address: trimOptional(data.get("address")),
    suburb: trimOptional(data.get("suburb")),
    message: trimOptional(data.get("message")),
    propertyInterest: trimOptional(data.get("propertyInterest")),
    pagePath,
  };
}

export function validateInquiry(input: InquiryInput): string | null {
  if (!input.fullName) return "Please enter your name.";
  if (!input.email) return "Please enter your email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export async function submitInquiry(input: InquiryInput): Promise<void> {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured. Add your keys to .env.local.");
  }

  const validationError = validateInquiry(input);
  if (validationError) {
    throw new Error(validationError);
  }

  await addDoc(collection(getDb(), INQUIRIES_COLLECTION), {
    source: input.source,
    sourceLabel: INQUIRY_SOURCE_LABELS[input.source],
    fullName: input.fullName,
    email: input.email,
    phone: input.phone ?? null,
    address: input.address ?? null,
    suburb: input.suburb ?? null,
    message: input.message ?? null,
    propertyInterest: input.propertyInterest ?? null,
    pagePath: input.pagePath ?? null,
    status: "new" satisfies InquiryStatus,
    createdAt: serverTimestamp(),
  });
}

function timestampToDate(value: Timestamp | null | undefined): Date | null {
  if (!value) return null;
  return value.toDate();
}

function mapInquiryDoc(id: string, data: DocumentData): InquiryRecord {
  const source = data.source as InquirySource;
  return {
    id,
    source,
    sourceLabel:
      typeof data.sourceLabel === "string"
        ? data.sourceLabel
        : (INQUIRY_SOURCE_LABELS[source] ?? "Inquiry"),
    fullName: String(data.fullName ?? ""),
    email: String(data.email ?? ""),
    phone: data.phone ? String(data.phone) : undefined,
    address: data.address ? String(data.address) : undefined,
    suburb: data.suburb ? String(data.suburb) : undefined,
    message: data.message ? String(data.message) : undefined,
    propertyInterest: data.propertyInterest ? String(data.propertyInterest) : undefined,
    pagePath: data.pagePath ? String(data.pagePath) : undefined,
    status: (data.status as InquiryStatus) ?? "new",
    createdAt: timestampToDate(data.createdAt as Timestamp | undefined),
  };
}

export async function fetchRecentInquiries(max = 50): Promise<InquiryRecord[]> {
  if (!isFirebaseConfigured()) {
    return [];
  }

  const snapshot = await getDocs(
    query(collection(getDb(), INQUIRIES_COLLECTION), orderBy("createdAt", "desc"), limit(max)),
  );

  return snapshot.docs.map((d) => mapInquiryDoc(d.id, d.data()));
}

export function subscribeInquiries(
  onData: (inquiries: InquiryRecord[]) => void,
  onError?: (error: Error) => void,
): () => void {
  const q = query(collection(getDb(), INQUIRIES_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      onData(snapshot.docs.map((d) => mapInquiryDoc(d.id, d.data())));
    },
    (err) => onError?.(err),
  );
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  await updateDoc(doc(getDb(), INQUIRIES_COLLECTION, id), { status });
}

export const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  "new",
  "contacted",
  "quoted",
  "confirmed",
  "lost",
];

export function filterInquiriesBySources(
  inquiries: InquiryRecord[],
  sources?: InquirySource[],
): InquiryRecord[] {
  if (!sources?.length) return inquiries;
  return inquiries.filter((i) => sources.includes(i.source));
}

export function countInquiriesByStatus(inquiries: InquiryRecord[], status?: InquiryStatus): number {
  if (!status) return inquiries.length;
  return inquiries.filter((i) => i.status === status).length;
}

export function formatInquiryLocation(record: InquiryRecord): string {
  if (record.suburb && record.address) {
    return `${record.suburb}`;
  }
  return record.suburb ?? record.address ?? "-";
}

export function formatInquiryDate(date: Date | null): string {
  if (!date) return "Submitted recently";
  return `Submitted ${date.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
  })}`;
}

export function getInquiryLocationKey(record: InquiryRecord): string {
  const location = formatInquiryLocation(record);
  return location === "-" ? "" : location;
}

export type InquirySubmittedFilter =
  | "all"
  | "today"
  | "last-7-days"
  | "last-30-days"
  | `month:${string}`;

export function matchesInquirySubmittedFilter(
  date: Date | null,
  filter: InquirySubmittedFilter,
): boolean {
  if (filter === "all") return true;
  if (!date) return false;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (filter === "today") {
    return date >= startOfToday;
  }

  if (filter === "last-7-days") {
    const from = new Date(startOfToday);
    from.setDate(from.getDate() - 7);
    return date >= from;
  }

  if (filter === "last-30-days") {
    const from = new Date(startOfToday);
    from.setDate(from.getDate() - 30);
    return date >= from;
  }

  if (filter.startsWith("month:")) {
    const monthKey = filter.slice("month:".length);
    const [year, month] = monthKey.split("-").map(Number);
    if (!year || !month) return true;
    return date.getFullYear() === year && date.getMonth() + 1 === month;
  }

  return true;
}

export function getInquiryMonthFilterOptions(
  inquiries: InquiryRecord[],
): { value: InquirySubmittedFilter; label: string }[] {
  const months = new Map<InquirySubmittedFilter, string>();

  for (const item of inquiries) {
    if (!item.createdAt) continue;
    const value =
      `month:${item.createdAt.getFullYear()}-${String(item.createdAt.getMonth() + 1).padStart(2, "0")}` as InquirySubmittedFilter;
    const label = item.createdAt.toLocaleDateString("en-AU", {
      month: "long",
      year: "numeric",
    });
    months.set(value, label);
  }

  return Array.from(months.entries())
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => b.value.localeCompare(a.value));
}

export const INQUIRY_STATUS_STYLES: Record<string, string> = {
  new: "bg-primary text-primary-foreground",
  confirmed: "bg-secondary text-secondary-foreground",
  quoted: "bg-warning/15 text-warning",
  contacted: "bg-accent text-accent-foreground",
  lost: "bg-muted text-muted-foreground",
};

export function formatInquiryStatus(status: InquiryStatus): string {
  const labels: Record<InquiryStatus, string> = {
    new: "New Lead",
    contacted: "Contacted",
    quoted: "Quoted",
    confirmed: "Confirmed",
    lost: "Lost",
  };
  return labels[status] ?? "New Lead";
}

const SAMPLE_SEED_MIN_COUNT = 5;

export async function seedSampleInquiriesIfNeeded(): Promise<{
  seeded: number;
  skipped: boolean;
  reason?: string;
}> {
  if (!isFirebaseConfigured()) {
    return { seeded: 0, skipped: true, reason: "Firebase is not configured." };
  }

  const col = collection(getDb(), INQUIRIES_COLLECTION);
  const countSnap = await getCountFromServer(col);
  const existingCount = countSnap.data().count;

  if (existingCount >= SAMPLE_SEED_MIN_COUNT) {
    return { seeded: 0, skipped: true, reason: "Inquiries collection already has data." };
  }

  const batch = writeBatch(getDb());

  for (const record of SAMPLE_INQUIRIES) {
    const ref = doc(col);
    const payload = seedRecordToFirestoreDoc(record);
    batch.set(ref, {
      ...payload,
      createdAt: Timestamp.fromDate(payload.createdAt),
    });
  }

  await batch.commit();
  return { seeded: SAMPLE_INQUIRIES.length, skipped: false };
}
