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
import { Pencil, Plus, Trash2 } from "lucide-react";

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
import {
  articleToFormValues,
  BLOGS_COLLECTION,
  createBlog,
  deleteBlog,
  emptyBlogFormValues,
  formatArticleDate,
  parseTagsInput,
  slugify,
  updateBlog,
  type BlogFormValues,
} from "@/lib/blogs";
import { BlogImageDropzone } from "@/components/admin/BlogImageDropzone";
import { uploadBlogImageToCloudinary } from "@/lib/cloudinary-upload";
import { getDb } from "@/lib/firestore";
import type { Article } from "@/types/article";

function mapSnapshotDoc(id: string, data: DocumentData): Article {
  const author = data.author as Article["author"] | undefined;
  const toIso = (v: unknown) => {
    if (!v) return undefined;
    if (typeof v === "string") return v;
    if (typeof v === "object" && v !== null && "toDate" in v) {
      return (v as Timestamp).toDate().toISOString();
    }
    return undefined;
  };
  return {
    id,
    slug: String(data.slug ?? ""),
    title: String(data.title ?? ""),
    excerpt: String(data.excerpt ?? ""),
    content: String(data.content ?? ""),
    imageURL: String(data.imageURL ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: {
      name: author?.name ? String(author.name) : "S&R Estate Agents",
      avatarURL: author?.avatarURL ? String(author.avatarURL) : undefined,
    },
    date: toIso(data.date) ?? new Date().toISOString(),
    createdAt: toIso(data.createdAt),
    lastUpdated: toIso(data.lastUpdated),
    isPopular: Boolean(data.isPopular),
  };
}

export function BlogAdminPanel() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogFormValues>(emptyBlogFormValues);
  const [tagsInput, setTagsInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(getDb(), BLOGS_COLLECTION), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setArticles(snapshot.docs.map((d) => mapSnapshotDoc(d.id, d.data())));
        setLoading(false);
      },
      () => {
        setError("Could not load blog posts. Check Firestore rules and configuration.");
        setLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyBlogFormValues);
    setTagsInput("");
    setError(null);
    setDialogOpen(true);
  };

  const openEdit = (article: Article) => {
    setEditingId(article.id ?? null);
    setForm(articleToFormValues(article));
    setTagsInput(article.tags.join(", "));
    setError(null);
    setDialogOpen(true);
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: prev.slug || slugify(title),
    }));
  };

  const handleImageUpload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadBlogImageToCloudinary(file);
      setForm((prev) => ({ ...prev, imageURL: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    setSaving(true);
    setError(null);
    const payload: BlogFormValues = {
      ...form,
      slug: form.slug.trim() || slugify(form.title),
      tags: parseTagsInput(tagsInput),
    };
    try {
      if (editingId) {
        await updateBlog(editingId, payload);
      } else {
        await createBlog(payload);
      }
      setDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this blog post? This cannot be undone.")) return;
    try {
      await deleteBlog(id);
    } catch {
      setError("Failed to delete post.");
    }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <AdminToolbarSkeleton />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {articles.length} post{articles.length === 1 ? "" : "s"} in Firestore collection{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">blogs</code>
          </p>
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            New post
          </Button>
        </div>
      )}

      {error && !dialogOpen ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {loading ? (
          <AdminTableSkeleton rows={4} columns={5} />
        ) : articles.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            No blog posts yet. Create your first article.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Popular</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell className="max-w-[240px] font-medium">{article.title}</TableCell>
                  <TableCell className="text-muted-foreground">{article.slug}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatArticleDate(article.date)}
                  </TableCell>
                  <TableCell>{article.isPopular ? "Yes" : "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(article)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => article.id && handleDelete(article.id)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit post" : "New post"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="blog-title">Title</Label>
              <Input
                id="blog-title"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="blog-slug">Slug</Label>
              <Input
                id="blog-slug"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="blog-excerpt">Excerpt</Label>
              <Textarea
                id="blog-excerpt"
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="blog-content">Content (Markdown)</Label>
              <Textarea
                id="blog-content"
                rows={12}
                value={form.content}
                onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
                className="font-mono text-sm"
              />
            </div>
            <div className="grid gap-2">
              <Label>Featured image</Label>
              <BlogImageDropzone
                imageUrl={form.imageURL || undefined}
                uploading={uploading}
                onUpload={(file) => handleImageUpload(file)}
              />
              <div className="grid gap-2">
                <Label htmlFor="blog-image-url" className="text-xs text-muted-foreground">
                  Or paste image URL
                </Label>
                <Input
                  id="blog-image-url"
                  value={form.imageURL}
                  onChange={(e) => setForm((p) => ({ ...p, imageURL: e.target.value }))}
                  placeholder="https://res.cloudinary.com/…"
                  disabled={uploading}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="blog-tags">Tags (comma-separated)</Label>
              <Input
                id="blog-tags"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="market insight, selling guide"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="blog-author">Author name</Label>
                <Input
                  id="blog-author"
                  value={form.authorName}
                  onChange={(e) => setForm((p) => ({ ...p, authorName: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="blog-date">Publication date</Label>
                <Input
                  id="blog-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="blog-popular"
                checked={form.isPopular}
                onCheckedChange={(checked) => setForm((p) => ({ ...p, isPopular: checked }))}
              />
              <Label htmlFor="blog-popular">Mark as popular</Label>
            </div>
            {error ? (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={() => void handleSave()} disabled={saving || uploading}>
              {saving ? "Saving…" : editingId ? "Update" : "Publish"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
