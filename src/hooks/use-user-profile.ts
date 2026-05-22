"use client";

import type { User } from "firebase/auth";
import { useCallback, useEffect, useState } from "react";

import { auth } from "@/lib/firebase-auth";
import { ensureUserProfileForAuthUser, getUserProfile } from "@/lib/users";
import type { AppUserProfile } from "@/types/user";

export function useUserProfile(user: User | null, authLoading: boolean) {
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let next = await getUserProfile(user.uid);
      if (!next) {
        next = await ensureUserProfileForAuthUser(user);
      }
      setProfile(next);
    } catch {
      setError("Could not load your profile.");
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    void refresh();
  }, [authLoading, refresh]);

  return { profile, loading: authLoading || loading, error, refresh };
}

export function useCurrentUserProfile() {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authLoading, setAuthLoading] = useState(!auth.currentUser);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((next) => {
      setUser(next);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  return useUserProfile(user, authLoading);
}
