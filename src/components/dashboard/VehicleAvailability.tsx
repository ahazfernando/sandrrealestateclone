import Link from "next/link";
import { Home, KeyRound, Building2 } from "lucide-react";

const pipeline = [
  {
    label: "For Sale",
    value: 34,
    total: 86,
    icon: Home,
    color: "bg-success",
    change: "+4 this week",
    href: "/for-sale",
  },
  {
    label: "For Lease",
    value: 28,
    total: 86,
    icon: KeyRound,
    color: "bg-primary",
    change: "+2 this week",
    href: "/for-lease",
  },
  {
    label: "Commercial",
    value: 24,
    total: 86,
    icon: Building2,
    color: "bg-secondary",
    change: "Stable",
    href: "/commercial/for-sale",
  },
];

export const VehicleAvailability = () => (
  <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h3 className="font-bold">Listing Pipeline</h3>
        <p className="text-xs text-muted-foreground">Residential, rental &amp; commercial stock</p>
      </div>
      <Link
        href="/admin/listings"
        className="rounded-full bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary"
      >
        Live
      </Link>
    </div>

    <div className="space-y-5">
      {pipeline.map((f) => {
        const pct = Math.round((f.value / f.total) * 100);
        return (
          <Link key={f.label} href={f.href} className="block transition-opacity hover:opacity-90">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${f.color} text-white`}
                >
                  <f.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground">{f.change}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">{f.value}</div>
                <div className="text-[11px] text-muted-foreground">{pct}%</div>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full transition-all ${f.color}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  </div>
);
