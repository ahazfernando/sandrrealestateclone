import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminInquiriesPage() {
  return <AdminInquiryPage config={adminInquiryPages.all} />;
}
