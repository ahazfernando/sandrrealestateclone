import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";

import { getDb } from "@/lib/firestore";
import { isFirebaseConfigured } from "@/lib/firebase-auth";
import type { AppUserProfile, UserRole, UserStatus } from "@/types/user";
import type { User } from "firebase/auth";

export const USERS_COLLECTION = "users";

function timestampToIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as Timestamp).toDate().toISOString();
  }
  return undefined;
}

function mapDocToProfile(id: string, data: DocumentData): AppUserProfile {
  return {
    uid: id,
    email: String(data.email ?? ""),
    firstName: String(data.firstName ?? ""),
    lastName: String(data.lastName ?? ""),
    displayName: String(data.displayName ?? ""),
    status: (data.status as UserStatus) ?? "pending",
    role: (data.role as UserRole) ?? "staff",
    createdAt: timestampToIso(data.createdAt) ?? new Date().toISOString(),
    updatedAt: timestampToIso(data.updatedAt),
    approvedAt: timestampToIso(data.approvedAt),
    approvedBy: data.approvedBy ? String(data.approvedBy) : undefined,
  };
}

export function getBootstrapAdminEmails(): string[] {
  const raw = process.env.NEXT_PUBLIC_BOOTSTRAP_ADMIN_EMAILS ?? "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isBootstrapAdminEmail(email: string): boolean {
  return getBootstrapAdminEmails().includes(email.trim().toLowerCase());
}

export function getFirstName(profile: AppUserProfile | null, authUser?: User | null): string {
  if (profile?.firstName?.trim()) return profile.firstName.trim();
  const display = profile?.displayName ?? authUser?.displayName ?? "";
  const part = display.trim().split(/\s+/)[0];
  return part || "Admin";
}

export function getFullName(profile: AppUserProfile | null, authUser?: User | null): string {
  if (profile?.displayName?.trim()) return profile.displayName.trim();
  if (profile?.firstName || profile?.lastName) {
    return `${profile.firstName} ${profile.lastName}`.trim();
  }
  return authUser?.displayName?.trim() || "S&R Admin";
}

export async function getUserProfile(uid: string): Promise<AppUserProfile | null> {
  if (!isFirebaseConfigured()) return null;
  const snap = await getDoc(doc(getDb(), USERS_COLLECTION, uid));
  if (!snap.exists()) return null;
  return mapDocToProfile(snap.id, snap.data());
}

export async function createPendingUserProfile(
  user: User,
  details: { firstName: string; lastName: string },
): Promise<AppUserProfile> {
  const firstName = details.firstName.trim();
  const lastName = details.lastName.trim();
  const displayName = `${firstName} ${lastName}`.trim();
  const email = user.email ?? "";

  const profile: Omit<AppUserProfile, "createdAt" | "updatedAt"> & {
    createdAt: ReturnType<typeof serverTimestamp>;
    updatedAt: ReturnType<typeof serverTimestamp>;
  } = {
    uid: user.uid,
    email,
    firstName,
    lastName,
    displayName,
    status: "pending",
    role: "staff",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(getDb(), USERS_COLLECTION, user.uid), profile);
  return {
    ...profile,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function ensureUserProfileForAuthUser(user: User): Promise<AppUserProfile> {
  const existing = await getUserProfile(user.uid);
  if (existing) return existing;

  const email = user.email ?? "";
  const displayName = user.displayName?.trim() ?? "";
  const [firstName = "", ...rest] = displayName.split(/\s+/);
  const lastName = rest.join(" ");
  const bootstrap = isBootstrapAdminEmail(email);

  const status: UserStatus = bootstrap ? "approved" : "pending";
  const role: UserRole = bootstrap ? "admin" : "staff";

  const profile = {
    uid: user.uid,
    email,
    firstName: firstName || "Admin",
    lastName,
    displayName: displayName || email,
    status,
    role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...(bootstrap ? { approvedAt: serverTimestamp() } : {}),
  };

  await setDoc(doc(getDb(), USERS_COLLECTION, user.uid), profile);

  return {
    uid: user.uid,
    email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    displayName: profile.displayName,
    status,
    role,
    createdAt: new Date().toISOString(),
  };
}

export async function fetchAllUsers(): Promise<AppUserProfile[]> {
  if (!isFirebaseConfigured()) return [];
  const snapshot = await getDocs(
    query(collection(getDb(), USERS_COLLECTION), orderBy("createdAt", "desc")),
  );
  return snapshot.docs.map((d) => mapDocToProfile(d.id, d.data()));
}

export function subscribeUsers(
  onData: (users: AppUserProfile[]) => void,
  onError?: (error: Error) => void,
): () => void {
  const q = query(collection(getDb(), USERS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      onData(snapshot.docs.map((d) => mapDocToProfile(d.id, d.data())));
    },
    (err) => onError?.(err),
  );
}

export async function approveUser(uid: string, approverUid: string): Promise<void> {
  await updateDoc(doc(getDb(), USERS_COLLECTION, uid), {
    status: "approved" satisfies UserStatus,
    updatedAt: serverTimestamp(),
    approvedAt: serverTimestamp(),
    approvedBy: approverUid,
  });
}

export async function rejectUser(uid: string, approverUid: string): Promise<void> {
  await updateDoc(doc(getDb(), USERS_COLLECTION, uid), {
    status: "rejected" satisfies UserStatus,
    updatedAt: serverTimestamp(),
    approvedBy: approverUid,
  });
}

export async function setUserRole(uid: string, role: UserRole, approverUid: string): Promise<void> {
  await updateDoc(doc(getDb(), USERS_COLLECTION, uid), {
    role,
    updatedAt: serverTimestamp(),
    approvedBy: approverUid,
  });
}

export async function countPendingUsers(): Promise<number> {
  if (!isFirebaseConfigured()) return 0;
  const snapshot = await getDocs(
    query(collection(getDb(), USERS_COLLECTION), where("status", "==", "pending")),
  );
  return snapshot.size;
}

export function formatUserStatus(status: UserStatus): string {
  const labels: Record<UserStatus, string> = {
    pending: "Pending approval",
    approved: "Approved",
    rejected: "Rejected",
  };
  return labels[status];
}
