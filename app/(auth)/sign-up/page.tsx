import type { Metadata } from "next";

import { AuthGuestGuard } from "@/components/auth/AuthGuestGuard";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignUpForm } from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your S & R Estate Agents account.",
};

export default function SignUpPage() {
  return (
    <AuthGuestGuard>
      <AuthShell>
        <SignUpForm />
      </AuthShell>
    </AuthGuestGuard>
  );
}
