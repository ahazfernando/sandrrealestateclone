import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";

import type { FaqItem } from "@/components/faq-section";
import { getDb } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase-auth";

export const OFF_MARKET_FAQS_COLLECTION = "offMarketFaqs";

export type OffMarketFaqRecord = FaqItem & {
  id: string;
  sortOrder: number;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type OffMarketFaqFormValues = {
  question: string;
  answer: string;
  sortOrder: number;
  published: boolean;
};

export const DEFAULT_OFF_MARKET_FAQS: FaqItem[] = [
  {
    question: "Who can access off-market listings?",
    answer:
      "Registered buyers who have shared their brief and been qualified by our team. We match properties to budget, location, and timeline before sharing full details.",
  },
  {
    question: "Does off-market mean a discount?",
    answer:
      "Not necessarily. Many vendors choose discretion for privacy or timing, pricing reflects current market evidence, not a fire sale. Your agent will explain comparable sales with every briefing.",
  },
  {
    question: "How quickly will I hear about new stock?",
    answer:
      "When a listing aligns with your brief, we aim to contact you within 24 hours with a summary pack. High-demand briefs may receive multiple introductions in a single week.",
  },
  {
    question: "Can I sell my property off-market too?",
    answer:
      "Yes. Speak with our team about a discreet sale strategy, we can test buyer demand privately before committing to a full public campaign.",
  },
];

export const emptyOffMarketFaqFormValues: OffMarketFaqFormValues = {
  question: "",
  answer: "",
  sortOrder: 0,
  published: true,
};

function timestampToIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as Timestamp).toDate().toISOString();
  }
  return undefined;
}

function mapDocToFaq(id: string, data: DocumentData): OffMarketFaqRecord {
  return {
    id,
    question: String(data.question ?? ""),
    answer: String(data.answer ?? ""),
    sortOrder: Number.isFinite(data.sortOrder) ? Number(data.sortOrder) : 0,
    published: data.published !== false,
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

function sortFaqs(faqs: OffMarketFaqRecord[]): OffMarketFaqRecord[] {
  return [...faqs].sort((a, b) => a.sortOrder - b.sortOrder || a.question.localeCompare(b.question));
}

export function faqToFormValues(faq: OffMarketFaqRecord): OffMarketFaqFormValues {
  return {
    question: faq.question,
    answer: faq.answer,
    sortOrder: faq.sortOrder,
    published: faq.published,
  };
}

export function faqRecordsToItems(faqs: OffMarketFaqRecord[]): FaqItem[] {
  return faqs.map(({ question, answer }) => ({ question, answer }));
}

async function fetchAllFaqs(): Promise<OffMarketFaqRecord[]> {
  if (!isFirebaseConfigured()) return [];

  const snapshot = await getDocs(
    query(collection(getDb(), OFF_MARKET_FAQS_COLLECTION), orderBy("sortOrder", "asc")),
  );

  return sortFaqs(snapshot.docs.map((d) => mapDocToFaq(d.id, d.data())));
}

/** Published FAQs for the public Off Market page. Falls back to defaults when Firestore is empty. */
export async function getPublishedOffMarketFaqs(): Promise<FaqItem[]> {
  const all = await fetchAllFaqs();
  const published = all.filter((faq) => faq.published);

  if (published.length > 0) {
    return faqRecordsToItems(published);
  }

  return DEFAULT_OFF_MARKET_FAQS;
}

/** All FAQs for admin (including drafts). */
export async function getOffMarketFaqsForAdmin(): Promise<OffMarketFaqRecord[]> {
  return fetchAllFaqs();
}

export async function createOffMarketFaq(values: OffMarketFaqFormValues): Promise<string> {
  const ref = await addDoc(collection(getDb(), OFF_MARKET_FAQS_COLLECTION), {
    question: values.question.trim(),
    answer: values.answer.trim(),
    sortOrder: values.sortOrder,
    published: values.published,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateOffMarketFaq(id: string, values: OffMarketFaqFormValues): Promise<void> {
  await updateDoc(doc(getDb(), OFF_MARKET_FAQS_COLLECTION, id), {
    question: values.question.trim(),
    answer: values.answer.trim(),
    sortOrder: values.sortOrder,
    published: values.published,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteOffMarketFaq(id: string): Promise<void> {
  await deleteDoc(doc(getDb(), OFF_MARKET_FAQS_COLLECTION, id));
}

export async function seedDefaultOffMarketFaqs(): Promise<number> {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }

  const existing = await fetchAllFaqs();
  if (existing.length > 0) {
    return 0;
  }

  for (const [index, item] of DEFAULT_OFF_MARKET_FAQS.entries()) {
    await addDoc(collection(getDb(), OFF_MARKET_FAQS_COLLECTION), {
      question: item.question,
      answer: item.answer,
      sortOrder: index,
      published: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  return DEFAULT_OFF_MARKET_FAQS.length;
}

export async function getNextOffMarketFaqSortOrder(): Promise<number> {
  const all = await fetchAllFaqs();
  if (all.length === 0) return 0;
  return Math.max(...all.map((faq) => faq.sortOrder)) + 1;
}
