"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/hooks/use-auth";

export function AdminRoleGuard({
  children,
  requireAdmin = false,
}: {
  children: React.ReactNode;
  requireAdmin?: boolean;
}) {
  const router = useRouter();
  const { loading, isAdmin } = useAuth();

  useEffect(() => {
    if (!loading && requireAdmin && !isAdmin) {
      router.replace("/admin");
    }
  }, [loading, requireAdmin, isAdmin, router]);

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  }

  if (requireAdmin && !isAdmin) {
    return null;
  }

  return <>{children}</>;
}
