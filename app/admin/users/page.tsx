import { UserManagementPanel } from "@/components/admin/UserManagementPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { AdminRoleGuard } from "@/components/dashboard/AdminRoleGuard";

export const metadata = {
  title: "User Management",
  robots: { index: false, follow: false },
};

export default function AdminUsersPage() {
  return (
    <AdminRoleGuard requireAdmin>
      <AdminPageHeader
        title="User Management"
        description="Review sign-up requests and approve or reject access to the admin portal."
      />
      <UserManagementPanel />
    </AdminRoleGuard>
  );
}
