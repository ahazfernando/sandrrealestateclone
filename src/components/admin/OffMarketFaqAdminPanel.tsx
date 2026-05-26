"use client";

import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";
import { ArrowDown, ArrowUp, GripVertical, Pencil, Plus, Trash2 } from "lucide-react";

import { AdminTableSkeleton, AdminToolbarSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import type { FaqItem } from "@/components/faq-section";
import { OffMarketFaqPreview } from "@/components/admin/OffMarketFaqPreview";
import { getDb } from "@/lib/firestore";
import {
  createOffMarketFaq,
  deleteOffMarketFaq,
  emptyOffMarketFaqFormValues,
  faqRecordsToItems,
  faqToFormValues,
  getNextOffMarketFaqSortOrder,
  OFF_MARKET_FAQS_COLLECTION,
  seedDefaultOffMarketFaqs,
  updateOffMarketFaq,
  type OffMarketFaqFormValues,
  type OffMarketFaqRecord,
  DEFAULT_OFF_MARKET_FAQS,
} from "@/lib/off-market-faq";

function timestampToIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as Timestamp).toDate().toISOString();
  }
  return undefined;
}

function mapSnapshotDoc(id: string, data: DocumentData): OffMarketFaqRecord {
  return {
    id,
    question: String(data.question ?? ""),
    answer: String(data.answer ?? ""),
    sortOrder: Number.isFinite(data.sortOrder) ? Number(data.sortOrder) : 0,
    published: data.published !== false,
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

function sortFaqs(faqs: OffMarketFaqRecord[]): OffMarketFaqRecord[] {
  return [...faqs].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function OffMarketFaqAdminPanel() {
  const [faqs, setFaqs] = useState<OffMarketFaqRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<OffMarketFaqFormValues>(emptyOffMarketFaqFormValues);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  const publishedFaqs = sortFaqs(faqs).filter((f) => f.published);
  const previewItems: FaqItem[] = publishedFaqs.length > 0
    ? faqRecordsToItems(publishedFaqs)
    : DEFAULT_OFF_MARKET_FAQS;

  // Live Firestore subscription
  useEffect(() => {
    const q = query(
      collection(getDb(), OFF_MARKET_FAQS_COLLECTION),
      orderBy("sortOrder", "asc"),
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setFaqs(sortFaqs(snapshot.docs.map((d) => mapSnapshotDoc(d.id, d.data()))));
        setLoading(false);
      },
      () => {
        setError("Could not load FAQ items. Check Firestore rules and configuration.");
        setLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  // Highlight the editing faq in preview when dialog is open
  useEffect(() => {
    if (!dialogOpen) {
      setHighlightIndex(null);
      return;
    }
    if (editingId) {
      const idx = publishedFaqs.findIndex((f) => f.id === editingId);
      setHighlightIndex(idx >= 0 ? idx : null);
    } else {
      // new item would appear at end
      setHighlightIndex(null);
    }
  }, [dialogOpen, editingId]);

  const openCreate = async () => {
    setEditingId(null);
    const nextOrder = faqs.length > 0 ? Math.max(...faqs.map((f) => f.sortOrder)) + 1 : 0;
    setForm({ ...emptyOffMarketFaqFormValues, sortOrder: nextOrder });
    setError(null);
    setDialogOpen(true);
  };

  const openEdit = (faq: OffMarketFaqRecord) => {
    setEditingId(faq.id);
    setForm(faqToFormValues(faq));
    setError(null);
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.question.trim()) {
      setError("Question is required.");
      return;
    }
    if (!form.answer.trim()) {
      setError("Answer is required.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        await updateOffMarketFaq(editingId, form);
      } else {
        await createOffMarketFaq(form);
      }
      setDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save FAQ.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this FAQ item? This cannot be undone.")) return;
    try {
      await deleteOffMarketFaq(id);
    } catch {
      setError("Failed to delete FAQ.");
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setError(null);
    try {
      const count = await seedDefaultOffMarketFaqs();
      if (count === 0) {
        setError("Default FAQs not seeded — the collection already has items.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Seeding failed.");
    } finally {
      setSeeding(false);
    }
  };

  const handleMoveUp = async (faq: OffMarketFaqRecord, index: number) => {
    if (index === 0) return;
    const sorted = sortFaqs(faqs);
    const prev = sorted[index - 1];
    if (!prev) return;
    try {
      await updateOffMarketFaq(faq.id, { ...faqToFormValues(faq), sortOrder: prev.sortOrder });
      await updateOffMarketFaq(prev.id, {
        ...faqToFormValues(prev),
        sortOrder: faq.sortOrder,
      });
    } catch {
      setError("Failed to reorder.");
    }
  };

  const handleMoveDown = async (faq: OffMarketFaqRecord, index: number) => {
    const sorted = sortFaqs(faqs);
    if (index >= sorted.length - 1) return;
    const next = sorted[index + 1];
    if (!next) return;
    try {
      await updateOffMarketFaq(faq.id, { ...faqToFormValues(faq), sortOrder: next.sortOrder });
      await updateOffMarketFaq(next.id, {
        ...faqToFormValues(next),
        sortOrder: faq.sortOrder,
      });
    } catch {
      setError("Failed to reorder.");
    }
  };

  const sorted = sortFaqs(faqs);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      {loading ? (
        <AdminToolbarSkeleton />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {faqs.length} FAQ item{faqs.length === 1 ? "" : "s"} in Firestore collection{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              {OFF_MARKET_FAQS_COLLECTION}
            </code>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setPreviewOpen(true)}
            >
              Preview page
            </Button>
            {faqs.length === 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleSeed()}
                disabled={seeding}
              >
                {seeding ? "Seeding…" : "Seed defaults"}
              </Button>
            )}
            <Button type="button" onClick={() => void openCreate()}>
              <Plus className="h-4 w-4" />
              New FAQ
            </Button>
          </div>
        </div>
      )}

      {error && !dialogOpen && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {loading ? (
          <AdminTableSkeleton rows={4} columns={5} />
        ) : faqs.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            No FAQ items yet. Add your first question or seed the defaults.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">Order</TableHead>
                <TableHead>Question</TableHead>
                <TableHead className="hidden sm:table-cell">Answer preview</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((faq, index) => (
                <TableRow key={faq.id}>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => void handleMoveUp(faq, index)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-muted/30 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={index === sorted.length - 1}
                        onClick={() => void handleMoveDown(faq, index)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-muted/30 text-muted-foreground transition hover:bg-muted disabled:opacity-30"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px] font-medium">
                    {faq.question || (
                      <span className="italic text-muted-foreground">Untitled</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden max-w-[260px] text-sm text-muted-foreground sm:table-cell">
                    <span className="line-clamp-2">{faq.answer}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={faq.published ? "default" : "secondary"}>
                      {faq.published ? "Published" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(faq)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => void handleDelete(faq.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Edit / Create dialog with side preview */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="flex max-h-[92vh] max-w-4xl flex-col gap-0 overflow-hidden p-0">
          <DialogHeader className="shrink-0 border-b border-border px-6 py-5">
            <DialogTitle>{editingId ? "Edit FAQ" : "New FAQ"}</DialogTitle>
          </DialogHeader>

          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            {/* Form */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-5">
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="faq-question">Question</Label>
                  <Input
                    id="faq-question"
                    placeholder="e.g. Who can access off-market listings?"
                    value={form.question}
                    onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="faq-answer">Answer</Label>
                  <Textarea
                    id="faq-answer"
                    rows={6}
                    placeholder="Write a clear, concise answer…"
                    value={form.answer}
                    onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="faq-sort-order">Sort order</Label>
                  <Input
                    id="faq-sort-order"
                    type="number"
                    min={0}
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))
                    }
                    className="w-32"
                  />
                  <p className="text-xs text-muted-foreground">
                    Lower numbers appear first. Use the up/down arrows in the table for quick
                    reordering.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Switch
                    id="faq-published"
                    checked={form.published}
                    onCheckedChange={(checked) => setForm((p) => ({ ...p, published: checked }))}
                  />
                  <Label htmlFor="faq-published">Published (visible on public site)</Label>
                </div>

                {error && (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}
              </div>
            </div>

            {/* Live preview sidebar */}
            <aside className="shrink-0 border-t border-border bg-muted/25 px-6 py-5 lg:w-[min(100%,22rem)] lg:border-l lg:border-t-0">
              <div className="lg:sticky lg:top-0">
                <OffMarketFaqPreview
                  items={[
                    ...previewItems.filter((_, i) =>
                      form.published ? true : publishedFaqs[i]?.id !== editingId,
                    ),
                    ...(form.published && !editingId && form.question
                      ? [{ question: form.question, answer: form.answer }]
                      : []),
                  ]}
                  highlightIndex={highlightIndex}
                />
              </div>
            </aside>
          </div>

          <DialogFooter className="shrink-0 border-t border-border px-6 py-4">
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={() => void handleSave()} disabled={saving}>
              {saving ? "Saving…" : editingId ? "Update" : "Add FAQ"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Full-page preview modal */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Off Market FAQ - Public Preview</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <OffMarketFaqPreview items={previewItems} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setPreviewOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
