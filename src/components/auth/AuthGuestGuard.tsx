"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { signOutUser } from "@/lib/firebase-auth";
import { useAuth } from "@/hooks/use-auth";

type AuthGuestGuardProps = {
  children: ReactNode;
  /** guest = sign-in/up only; pending = awaiting approval page */
  mode?: "guest" | "pending";
};

export function AuthGuestGuard({ children, mode = "guest" }: AuthGuestGuardProps) {
  const router = useRouter();
  const { user, profile, loading, isApproved, isPending, isRejected } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (mode === "pending") {
      if (!user) {
        router.replace("/sign-in");
        return;
      }
      if (isApproved) {
        router.replace("/admin");
        return;
      }
      if (isRejected) {
        void signOutUser().then(() => router.replace("/sign-in"));
      }
      return;
    }

    if (!user) return;

    if (isApproved) {
      router.replace("/admin");
      return;
    }
    if (isPending) {
      router.replace("/pending-approval");
      return;
    }
    if (isRejected) {
      void signOutUser();
    }
  }, [loading, user, profile, isApproved, isPending, isRejected, router, mode]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-white/90">Loading…</p>
      </div>
    );
  }

  if (mode === "guest" && user) {
    return null;
  }

  if (mode === "pending") {
    if (!user || isApproved || isRejected) {
      return null;
    }
    if (!isPending) {
      return null;
    }
  }

  return <>{children}</>;
}
