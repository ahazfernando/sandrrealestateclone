"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, MoreHorizontal } from "lucide-react";

import {
  fetchRecentInquiries,
  formatInquiryDate,
  formatInquiryLocation,
  formatInquiryStatus,
  INQUIRY_STATUS_STYLES,
  type InquiryRecord,
} from "@/lib/inquiries";
import { inquiryHref } from "@/lib/inquiry-routes";

type InquiriesTableProps = {
  limit?: number;
  showViewAll?: boolean;
};

export const InquiriesTable = ({ limit = 6, showViewAll = true }: InquiriesTableProps) => {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await fetchRecentInquiries(limit);
        if (!cancelled) {
          setInquiries(data);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load submissions. Check Firebase configuration.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-card">
      <div className="flex items-center justify-between p-6 pb-4">
        <div>
          <h2 className="text-xl font-bold">Recent Form Submissions</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Leads from appraisal, sell, lease &amp; commercial forms
          </p>
        </div>
        {showViewAll ? (
          <Link
            href="/admin/inquiries"
            className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-foreground"
          >
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : null}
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
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-muted-foreground">
                  Loading submissions…
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-red-600">
                  {error}
                </td>
              </tr>
            ) : inquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-muted-foreground">
                  No form submissions yet. Submissions from the website will appear here.
                </td>
              </tr>
            ) : (
              inquiries.map((q) => {
                const statusLabel = formatInquiryStatus(q.status);
                return (
                  <tr
                    key={q.id}
                    className="border-t border-border transition-colors hover:bg-muted/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                          {q.fullName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium">{q.fullName}</div>
                          <div className="text-xs text-muted-foreground">{q.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-muted-foreground">{q.sourceLabel}</td>
                    <td className="px-4 py-4 text-muted-foreground">{formatInquiryLocation(q)}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                      {formatInquiryDate(q.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${INQUIRY_STATUS_STYLES[q.status] ?? INQUIRY_STATUS_STYLES.new}`}
                      >
                        {statusLabel}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={inquiryHref(q.source, q.pagePath)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
                        title="View public form"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
