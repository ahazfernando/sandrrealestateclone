"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { signOutUser } from "@/lib/firebase-auth";
import { useAuth } from "@/hooks/use-auth";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, profile, loading, isApproved, isPending, isRejected } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/sign-in");
      return;
    }

    if (isRejected) {
      void signOutUser().then(() => router.replace("/sign-in"));
      return;
    }

    if (isPending) {
      router.replace("/pending-approval");
    }
  }, [loading, user, profile, isApproved, isPending, isRejected, router]);

  if (loading) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (!user || !isApproved) {
    return null;
  }

  return <>{children}</>;
}
