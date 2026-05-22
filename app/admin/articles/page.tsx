import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";

export default function AdminArticlesPage() {
  return (
    <AdminPageHeader
      title="Articles & Media"
      description="Manage blog articles and media content shown on the public site."
      publicHref="/articles"
      publicLabel="View Articles page"
    />
  );
}
