import { SettingsAdminPanel } from "@/components/admin/SettingsAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminSettingsPage() {
  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Portal preferences and notification settings."
      />
      <SettingsAdminPanel />
    </>
  );
}
