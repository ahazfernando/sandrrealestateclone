"use client";

import { useEffect, useMemo, useState } from "react";

import { AdminListSkeleton } from "@/components/skeletons";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { StatCards } from "@/components/dashboard/StatCards";
import {
  INQUIRY_SOURCE_LABELS,
  subscribeInquiries,
  type InquiryRecord,
  type InquirySource,
} from "@/lib/inquiries";

export function ReportsAdminPanel() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeInquiries((data) => {
      setInquiries(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const bySource = useMemo(() => {
    const counts = new Map<InquirySource, number>();
    for (const item of inquiries) {
      counts.set(item.source, (counts.get(item.source) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([source, count]) => ({
        source,
        label: INQUIRY_SOURCE_LABELS[source],
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [inquiries]);

  const maxCount = Math.max(...bySource.map((s) => s.count), 1);

  return (
    <div className="space-y-8">
      <StatCards />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <PerformanceChart />
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h2 className="text-lg font-bold">Leads by form</h2>
          <p className="mt-1 text-sm text-muted-foreground">Live from Firestore submissions</p>
          {loading ? (
            <AdminListSkeleton items={5} />
          ) : bySource.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground">No data yet.</p>
          ) : (
            <ul className="mt-6 space-y-4">
              {bySource.map(({ label, count }) => (
                <li key={label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-medium">{label}</span>
                    <span className="text-muted-foreground">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Conversion rate", value: "24%", note: "Leads → appraisals" },
          { label: "Avg. response", value: "4.2h", note: "First contact" },
          { label: "This month", value: String(inquiries.length), note: "Total submissions" },
          {
            label: "Off-market regs",
            value: String(bySource.find((s) => s.source === "off-market")?.count ?? 0),
            note: "Buyer register",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-card p-5 shadow-card"
          >
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-2 font-display text-2xl font-bold">{item.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
