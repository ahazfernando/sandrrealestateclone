"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { AuthField } from "@/components/auth/AuthField";
import { getAuthErrorMessage, signOutUser, signInWithEmail } from "@/lib/firebase-auth";
import { ensureUserProfileForAuthUser } from "@/lib/users";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const credential = await signInWithEmail(email.trim(), password);
      const profile = await ensureUserProfileForAuthUser(credential.user);

      if (profile.status === "rejected") {
        await signOutUser();
        setError("Your account access was declined. Contact an administrator.");
        return;
      }

      if (profile.status === "pending") {
        router.replace("/pending-approval");
        return;
      }

      router.replace("/admin");
    } catch (err) {
      setError(getAuthErrorMessage(err, "Invalid email or password. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Welcome Back!"
      description="Log in to manage listings, leads, and appraisals with ease."
      footerText="Don't have an account?"
      footerLinkLabel="Sign up here"
      footerHref="/sign-up"
    >
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <AuthField
          id="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isSubmitting}
          required
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isSubmitting}
          required
          showPasswordToggle
        />

        {error ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center rounded-lg bg-[#000000] text-sm font-semibold text-white transition-colors hover:bg-[#1a1a1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in…" : "Login"}
        </button>
      </form>
    </AuthCard>
  );
}
