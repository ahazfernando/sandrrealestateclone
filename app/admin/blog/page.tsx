import { BlogAdminPanel } from "@/components/admin/BlogAdminPanel";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export const metadata = {
  title: "Blog",
  robots: { index: false, follow: false },
};

export default function AdminBlogPage() {
  return (
    <>
      <AdminPageHeader
        title="Blog"
        description="Create and manage blog posts stored in Firestore. Content supports Markdown."
        publicHref="/blog"
        publicLabel="View blog"
      />
      <BlogAdminPanel />
    </>
  );
}
