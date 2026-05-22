import type { Metadata } from "next";

import { AuthGuestGuard } from "@/components/auth/AuthGuestGuard";
import { AuthShell } from "@/components/auth/AuthShell";
import { PendingApprovalScreen } from "@/components/auth/PendingApprovalScreen";

export const metadata: Metadata = {
  title: "Pending Approval",
  robots: { index: false, follow: false },
};

export default function PendingApprovalPage() {
  return (
    <AuthGuestGuard mode="pending">
      <AuthShell>
        <PendingApprovalScreen />
      </AuthShell>
    </AuthGuestGuard>
  );
}
