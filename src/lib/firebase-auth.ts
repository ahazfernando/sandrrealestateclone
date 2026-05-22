import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type AuthError,
  type User,
  type UserCredential,
} from "firebase/auth";

import { app } from "@/lib/firebase";

export const auth = getAuth(app);

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  );
}

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-disabled": "This account has been disabled. Contact support.",
  "auth/user-not-found": "Invalid email or password. Please try again.",
  "auth/wrong-password": "Invalid email or password. Please try again.",
  "auth/invalid-credential": "Invalid email or password. Please try again.",
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/operation-not-allowed":
    "Email sign-in is not enabled. Check your Firebase project settings.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
};

export function getAuthErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as AuthError).code;
    if (code && AUTH_ERROR_MESSAGES[code]) {
      return AUTH_ERROR_MESSAGES[code];
    }
  }
  return fallback;
}

export async function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured. Add your keys to .env.local.");
  }
  return signInWithEmailAndPassword(auth, email, password);
}

export type SignUpDetails = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export async function signUpWithEmail(details: SignUpDetails): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured. Add your keys to .env.local.");
  }
  const credential = await createUserWithEmailAndPassword(auth, details.email, details.password);
  await updateProfile(credential.user, {
    displayName: `${details.firstName} ${details.lastName}`.trim(),
  });
  return credential;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export function getUserDisplayLabel(user: User | null): { name: string; email: string } {
  if (!user) {
    return { name: "S&R Admin", email: "admin@sandrestateagents.com.au" };
  }
  const name = user.displayName?.trim() || "S&R Admin";
  const email = user.email ?? "admin@sandrestateagents.com.au";
  return { name, email };
}
