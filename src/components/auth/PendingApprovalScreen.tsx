"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, LogOut } from "lucide-react";

import { AuthCard } from "@/components/auth/AuthCard";
import { signOutUser } from "@/lib/firebase-auth";
import { getFirstName } from "@/lib/users";
import { useAuth } from "@/hooks/use-auth";

export function PendingApprovalScreen() {
  const router = useRouter();
  const { user, profile, loading } = useAuth();
  const firstName = getFirstName(profile, user);

  const handleSignOut = async () => {
    await signOutUser();
    router.replace("/sign-in");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070A0D]">
        <p className="text-sm text-white/70">Loading…</p>
      </div>
    );
  }

  return (
    <AuthCard
      title={`Thanks, ${firstName}!`}
      description="Your account has been submitted and is awaiting administrator approval. You will be able to sign in once an admin approves your access."
      footerText="Already approved?"
      footerLinkLabel="Sign in"
      footerHref="/sign-in"
    >
      <div className="space-y-5">
        <div className="flex items-start gap-4 rounded-xl border border-[#E0E0E0] bg-[#fafafa] p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800">
            <Clock className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#000000]">Pending approval</p>
            <p className="mt-1 text-sm text-[#666666]">
              We typically review new accounts within one business day. You will receive access to
              the admin portal once approved.
            </p>
            {profile?.email ? (
              <p className="mt-2 text-xs text-[#999999]">Registered as {profile.email}</p>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#E0E0E0] bg-white text-sm font-semibold text-[#000000] transition-colors hover:bg-[#f5f5f5]"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>

        <p className="text-center text-xs text-[#666666]">
          Wrong account?{" "}
          <Link href="/sign-up" className="font-semibold text-[#000000] hover:underline">
            Register again
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}
