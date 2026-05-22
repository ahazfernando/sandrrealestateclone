import type { Metadata } from "next";

import { AuthGuestGuard } from "@/components/auth/AuthGuestGuard";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your S & R Estate Agents account.",
};

export default function SignInPage() {
  return (
    <AuthGuestGuard>
      <AuthShell>
        <SignInForm />
      </AuthShell>
    </AuthGuestGuard>
  );
}
