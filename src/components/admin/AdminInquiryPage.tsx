import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { InquiriesAdminPanel } from "@/components/admin/InquiriesAdminPanel";
import type { AdminInquiryPageConfig } from "@/lib/admin-inquiry-pages";

type AdminInquiryPageProps = {
  config: AdminInquiryPageConfig;
};

export function AdminInquiryPage({ config }: AdminInquiryPageProps) {
  return (
    <>
      <AdminPageHeader
        title={config.title}
        description={config.description}
        publicHref={config.publicHref}
        publicLabel={config.publicLabel}
      />
      <InquiriesAdminPanel config={config} />
    </>
  );
}
