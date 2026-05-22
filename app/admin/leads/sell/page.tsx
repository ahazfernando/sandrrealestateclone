import { AdminInquiryPage } from "@/components/admin/AdminInquiryPage";
import { adminInquiryPages } from "@/lib/admin-inquiry-pages";

export default function AdminSellLeadsPage() {
  return <AdminInquiryPage config={adminInquiryPages.sellWithUs} />;
}
