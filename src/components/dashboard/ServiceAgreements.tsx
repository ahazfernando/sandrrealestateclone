import Link from "next/link";
import { Download, Eye, Bell, FileText, ExternalLink } from "lucide-react";

const formSources = [
  {
    id: "residential-appraisal",
    title: "Residential Appraisal",
    customer: "Olivia Bennett",
    property: "12 Ocean St, Brighton",
    start: "12 May 2026",
    end: "Follow-up 18 May",
    payment: "Scheduled",
    status: "Active",
    href: "/request-appraisal",
  },
  {
    id: "sell-with-us",
    title: "Sell With Us",
    customer: "Jack Thompson",
    property: "45 Toorak Rd, Toorak",
    start: "14 May 2026",
    end: "Listing prep",
    payment: "Pending",
    status: "Awaiting",
    href: "/sell-with-us",
  },
  {
    id: "rental-appraisal",
    title: "Rental Appraisal",
    customer: "Amelia Roberts",
    property: "8 King William St, Adelaide",
    start: "17 May 2026",
    end: "Report due 20 May",
    payment: "Complete",
    status: "Active",
    href: "/rental/request-appraisal",
  },
];

export const ServiceAgreements = () => (
  <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold">Website Forms</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Live forms on the public site — open to preview or test submissions
        </p>
      </div>
      <Link
        href="/admin/appraisals/residential"
        className="text-xs font-semibold text-primary hover:underline"
      >
        Manage appraisals
      </Link>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {formSources.map((a) => (
        <div
          key={a.id}
          className="rounded-2xl border border-border p-5 transition-all hover:border-primary/40 hover:shadow-elevated"
        >
          <div className="mb-3 flex items-start justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
              <FileText className="h-4 w-4" />
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                a.status === "Active" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
              }`}
            >
              {a.status}
            </span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Form</div>
          <div className="text-sm font-bold">{a.title}</div>

          <div className="mt-4 space-y-2 text-xs">
            <Row label="Lead" value={a.customer} />
            <Row label="Property" value={a.property} />
            <Row label="Received" value={a.start} />
            <Row label="Next step" value={a.end} />
            <Row
              label="Status"
              value={
                <span
                  className={`font-semibold ${a.payment === "Complete" ? "text-success" : a.payment === "Pending" ? "text-warning" : "text-foreground"}`}
                >
                  {a.payment}
                </span>
              }
            />
          </div>

          <div className="mt-5 flex items-center gap-2">
            <Link
              href={a.href}
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground transition-colors hover:opacity-90"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open form
            </Link>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-muted"
              title="View lead"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-muted"
              title="Export"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-muted"
              title="Send reminder"
            >
              <Bell className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-2">
    <span className="text-muted-foreground">{label}</span>
    <span className="truncate text-right font-medium">{value}</span>
  </div>
);
