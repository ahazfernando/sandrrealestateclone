import Link from "next/link";
import { MoreHorizontal, ArrowUpRight } from "lucide-react";

const inquiries = [
  {
    name: "Olivia Bennett",
    source: "Residential Appraisal",
    location: "Brighton, VIC",
    dates: "Submitted 12 May",
    status: "New Lead",
    formHref: "/request-appraisal",
  },
  {
    name: "Jack Thompson",
    source: "Sell With Us",
    location: "Toorak, VIC",
    dates: "Submitted 14 May",
    status: "Contacted",
    formHref: "/sell-with-us",
  },
  {
    name: "Charlotte Wilson",
    source: "Commercial Appraisal",
    location: "Brisbane, QLD",
    dates: "Submitted 15 May",
    status: "Quoted",
    formHref: "/commercial/request-appraisal",
  },
  {
    name: "William Harris",
    source: "Lease With Us",
    location: "Perth, WA",
    dates: "Submitted 16 May",
    status: "New Lead",
    formHref: "/lease-with-us",
  },
  {
    name: "Amelia Roberts",
    source: "Rental Appraisal",
    location: "Adelaide, SA",
    dates: "Submitted 17 May",
    status: "Confirmed",
    formHref: "/rental/request-appraisal",
  },
  {
    name: "Noah Mitchell",
    source: "Property Management FAQ",
    location: "Geelong, VIC",
    dates: "Submitted 18 May",
    status: "Lost",
    formHref: "/property-management-faq",
  },
];

const statusStyles: Record<string, string> = {
  "New Lead": "bg-primary text-primary-foreground",
  Confirmed: "bg-foreground text-background",
  Quoted: "bg-warning/15 text-warning",
  Contacted: "bg-accent text-accent-foreground",
  Lost: "bg-muted text-muted-foreground",
};

export const InquiriesTable = () => (
  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
    <div className="flex items-center justify-between p-6 pb-4">
      <div>
        <h2 className="text-xl font-bold">Recent Form Submissions</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Leads from appraisal, sell, lease &amp; commercial forms
        </p>
      </div>
      <Link
        href="/admin/inquiries"
        className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-foreground"
      >
        View all <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-muted/50 text-left text-xs text-muted-foreground">
            <th className="px-6 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Form</th>
            <th className="px-4 py-3 font-medium">Location</th>
            <th className="px-4 py-3 font-medium">Submitted</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-6 py-3 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {inquiries.map((q, i) => (
            <tr key={i} className="border-t border-border transition-colors hover:bg-muted/40">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                    {q.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="font-medium">{q.name}</div>
                </div>
              </td>
              <td className="px-4 py-4 text-muted-foreground">{q.source}</td>
              <td className="px-4 py-4 text-muted-foreground">{q.location}</td>
              <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">{q.dates}</td>
              <td className="px-4 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[q.status]}`}
                >
                  {q.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <Link
                  href={q.formHref}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
                  title="View public form"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
