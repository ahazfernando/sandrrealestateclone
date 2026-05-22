import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminSettingsPage() {
  return (
    <AdminPageHeader
      title="Settings"
      description="Portal preferences, notifications, and Firebase integration (configure in .env.local)."
    />
  );
}
