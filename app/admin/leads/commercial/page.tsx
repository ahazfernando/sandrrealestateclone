import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminCommercialLeadsPage() {
  return <AdminInquiryPage config={adminInquiryPages.commercialInquiries} />;
}
