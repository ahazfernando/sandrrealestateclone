"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, Mail, MapPin, Phone, Search, ExternalLink } from "lucide-react";

import { AdminTablePagination } from "@/components/admin/AdminTablePagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminTableSkeleton } from "@/components/skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import type { AdminInquiryPageConfig } from "@/lib/admin-inquiry-pages";
import { inquiryHref } from "@/lib/inquiry-routes";
import {
  countInquiriesByStatus,
  filterInquiriesBySources,
  formatInquiryDate,
  formatInquiryLocation,
  formatInquiryStatus,
  INQUIRY_STATUS_OPTIONS,
  INQUIRY_STATUS_STYLES,
  subscribeInquiries,
  updateInquiryStatus,
  type InquiryRecord,
  type InquiryStatus,
} from "@/lib/inquiries";
import { auth } from "@/lib/firebase-auth";

const PAGE_SIZE = 10;

type InquiriesAdminPanelProps = {
  config: AdminInquiryPageConfig;
};

export function InquiriesAdminPanel({ config }: InquiriesAdminPanelProps) {
  const [allInquiries, setAllInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const isAllInquiries = !config.sources;

  useEffect(() => {
    const unsubscribe = subscribeInquiries(
      (data) => {
        setAllInquiries(data);
        setLoading(false);
        setError(null);
      },
      () => {
        setError("Could not load inquiries. Check Firestore rules.");
        setLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  const scoped = useMemo(
    () => filterInquiriesBySources(allInquiries, config.sources),
    [allInquiries, config.sources],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scoped.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.phone?.toLowerCase().includes(q) ?? false) ||
        (item.suburb?.toLowerCase().includes(q) ?? false) ||
        (item.message?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [scoped, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, config.sources]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const seedSampleData = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) {
      setError("Sign in to load sample data.");
      return;
    }

    setSeeding(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/seed-inquiries", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        seeded?: number;
        skipped?: boolean;
        reason?: string;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to load sample data.");
      }

      if (data.skipped && data.reason) {
        setError(data.reason);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sample data.");
    } finally {
      setSeeding(false);
    }
  }, []);

  useEffect(() => {
    if (loading || !isAllInquiries || allInquiries.length > 0 || seeding) return;
    void seedSampleData();
  }, [loading, isAllInquiries, allInquiries.length, seeding, seedSampleData]);

  const stats = useMemo(
    () => ({
      total: scoped.length,
      new: countInquiriesByStatus(scoped, "new"),
      contacted: countInquiriesByStatus(scoped, "contacted"),
      confirmed: countInquiriesByStatus(scoped, "confirmed"),
    }),
    [scoped],
  );

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setUpdatingId(id);
    try {
      await updateInquiryStatus(id, status);
    } catch {
      setError("Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total leads", value: stats.total },
          { label: "New", value: stats.new, highlight: true },
          { label: "Contacted", value: stats.contacted },
          { label: "Confirmed", value: stats.confirmed },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl border border-border p-5 shadow-card ${
              stat.highlight ? "bg-primary text-primary-foreground" : "bg-card"
            }`}
          >
            <p
              className={`text-xs font-medium uppercase tracking-[0.14em] ${
                stat.highlight ? "text-primary-foreground/80" : "text-muted-foreground"
              }`}
            >
              {stat.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
      )}

      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search name, email, suburb…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as InquiryStatus | "all")}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {INQUIRY_STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>
                {formatInquiryStatus(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {loading || seeding ? (
          <AdminTableSkeleton rows={6} columns={config.sources ? 5 : 6} />
        ) : filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm text-muted-foreground">
              {scoped.length === 0
                ? "No form submissions yet."
                : "No submissions match your filters."}
            </p>
            {isAllInquiries && scoped.length === 0 ? (
              <Button
                type="button"
                variant="outline"
                className="mt-4 gap-2"
                disabled={seeding}
                onClick={() => void seedSampleData()}
              >
                <Database className="h-4 w-4" />
                Load 20 sample records
              </Button>
            ) : null}
            {config.publicHref ? (
              <Link
                href={config.publicHref}
                target="_blank"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                View public form <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        ) : (
          <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                {!config.sources ? <TableHead>Form</TableHead> : null}
                <TableHead>Location</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((item) => (
                <TableRow
                  key={item.id}
                  className="cursor-pointer hover:bg-muted/40"
                  onClick={() => setSelected(item)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                        {item.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium">{item.fullName}</div>
                        <div className="text-xs text-muted-foreground">{item.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  {!config.sources ? (
                    <TableCell className="text-muted-foreground">{item.sourceLabel}</TableCell>
                  ) : null}
                  <TableCell className="text-muted-foreground">
                    {formatInquiryLocation(item)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {formatInquiryDate(item.createdAt)}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Select
                      value={item.status}
                      disabled={updatingId === item.id}
                      onValueChange={(v) => void handleStatusChange(item.id, v as InquiryStatus)}
                    >
                      <SelectTrigger className="h-8 w-[140px] text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {INQUIRY_STATUS_OPTIONS.map((s) => (
                          <SelectItem key={s} value={s}>
                            {formatInquiryStatus(s)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <Button type="button" variant="ghost" size="sm" asChild>
                      <Link
                        href={inquiryHref(item.source, item.pagePath)}
                        target="_blank"
                        title="Public form"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <AdminTablePagination
            page={page}
            totalPages={totalPages}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
          </>
        )}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle>{selected.fullName}</DialogTitle>
                <p className="text-sm text-muted-foreground">{selected.sourceLabel}</p>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 shrink-0" />
                  <a href={`mailto:${selected.email}`} className="text-foreground hover:underline">
                    {selected.email}
                  </a>
                </div>
                {selected.phone ? (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4 shrink-0" />
                    <a href={`tel:${selected.phone}`} className="text-foreground hover:underline">
                      {selected.phone}
                    </a>
                  </div>
                ) : null}
                {(selected.address || selected.suburb) && (
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{[selected.address, selected.suburb].filter(Boolean).join(", ")}</span>
                  </div>
                )}
                {selected.propertyInterest ? (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Property interest
                    </p>
                    <p className="mt-1">{selected.propertyInterest}</p>
                  </div>
                ) : null}
                {selected.message ? (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Message
                    </p>
                    <p className="mt-1 whitespace-pre-wrap leading-relaxed">{selected.message}</p>
                  </div>
                ) : null}
                <p className="text-xs text-muted-foreground">
                  {formatInquiryDate(selected.createdAt)}
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
