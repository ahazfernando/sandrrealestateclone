"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";

import { auth } from "@/lib/firebase-auth";
import { useUserProfile } from "@/hooks/use-user-profile";
import type { AppUserProfile } from "@/types/user";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { profile, loading: profileLoading } = useUserProfile(user, loading);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return {
    user,
    profile,
    loading: loading || (Boolean(user) && profileLoading),
    isAuthenticated: Boolean(user),
    isApproved: profile?.status === "approved",
    isPending: profile?.status === "pending",
    isRejected: profile?.status === "rejected",
    isAdmin: profile?.role === "admin",
  };
}

export type { AppUserProfile };
