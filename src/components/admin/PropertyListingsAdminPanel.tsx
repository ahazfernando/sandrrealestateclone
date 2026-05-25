"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";

import { AdminTablePagination } from "@/components/admin/AdminTablePagination";
import { ListingCardPreview } from "@/components/admin/ListingCardPreview";
import { ListingImagesDropzone } from "@/components/admin/ListingImagesDropzone";
import { AdminTableSkeleton } from "@/components/skeletons";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { uploadListingImagesToCloudinary } from "@/lib/cloudinary-listing-upload";
import {
  defaultPriceDisplay,
  emptyListingForm,
  listingToFormValues,
  slugifyListing,
} from "@/lib/listing-mappers";
import {
  LISTING_CATEGORY_LABELS,
  LISTING_CATEGORY_PUBLIC_PATH,
  isRentalCategory,
} from "@/lib/listing-category";
import { formatRentPrice, formatSalePrice } from "@/lib/listing-filters";
import {
  createListing,
  deleteListing,
  subscribeListingsByCategory,
  updateListing,
} from "@/lib/listings";
import type { ListingCategory, ListingFormValues, ListingRecord } from "@/types/listing";

const PAGE_SIZE = 10;

const PROPERTY_TYPE_OPTIONS = ["For Sale", "Sold", "Leased/Rent"] as const;

function normalizePropertyType(type: string): (typeof PROPERTY_TYPE_OPTIONS)[number] {
  return (PROPERTY_TYPE_OPTIONS as readonly string[]).includes(type)
    ? (type as (typeof PROPERTY_TYPE_OPTIONS)[number])
    : "For Sale";
}

type PropertyListingsAdminPanelProps = {
  category: ListingCategory;
};

export function PropertyListingsAdminPanel({ category }: PropertyListingsAdminPanelProps) {
  const [listings, setListings] = useState<ListingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ListingFormValues>(() => emptyListingForm(category));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const isRental = isRentalCategory(category);
  const publicPath = LISTING_CATEGORY_PUBLIC_PATH[category];

  useEffect(() => {
    const unsubscribe = subscribeListingsByCategory(
      category,
      (data) => {
        setListings(data);
        setLoading(false);
      },
      () => {
        setError("Could not load listings. Check Firestore rules for the listings collection.");
        setLoading(false);
      },
    );
    return unsubscribe;
  }, [category]);

  const totalPages = Math.max(1, Math.ceil(listings.length / PAGE_SIZE));
  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return listings.slice(start, start + PAGE_SIZE);
  }, [listings, page]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyListingForm(category));
    setError(null);
    setDialogOpen(true);
  };

  const openEdit = (listing: ListingRecord) => {
    setEditingId(listing.id);
    setForm(listingToFormValues(listing));
    setError(null);
    setDialogOpen(true);
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: prev.slug || slugifyListing(title),
      cancellationNonRefundable:
        prev.cancellationNonRefundable ||
        (isRental ? `Non-Refundable - ${prev.priceDisplay} Total` : ""),
      cancellationRefundable:
        prev.cancellationRefundable || (isRental ? `Refundable - ${prev.priceDisplay} Total` : ""),
    }));
  };

  const handlePriceValueChange = (value: number) => {
    setForm((prev) => {
      const priceDisplay = defaultPriceDisplay(category, value);
      return {
        ...prev,
        priceValue: value,
        priceDisplay,
        cancellationNonRefundable: isRental
          ? `Non-Refundable - ${priceDisplay} Total`
          : prev.cancellationNonRefundable,
        cancellationRefundable: isRental
          ? `Refundable - ${priceDisplay} Total`
          : prev.cancellationRefundable,
      };
    });
  };

  const handleImagesUpload = async (files: File[]) => {
    setUploading(true);
    setError(null);
    try {
      const urls = await uploadListingImagesToCloudinary(files, form.imageUrls.length);
      setForm((prev) => ({ ...prev, imageUrls: [...prev.imageUrls, ...urls] }));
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
    if (form.imageUrls.length === 0) {
      setError("Upload at least one property image.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        await updateListing(editingId, category, form);
      } else {
        await createListing(category, form);
      }
      setDialogOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save listing.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this listing? This cannot be undone.")) return;
    try {
      await deleteListing(id);
    } catch {
      setError("Failed to delete listing.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {listings.length} listing{listings.length === 1 ? "" : "s"} in Firestore ·{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">listings</code>
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" asChild>
            <Link href={publicPath} target="_blank">
              <ExternalLink className="h-4 w-4" />
              View public page
            </Link>
          </Button>
          <Button type="button" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            New property
          </Button>
        </div>
      </div>

      {error && !dialogOpen ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {loading ? (
          <AdminTableSkeleton rows={5} columns={5} />
        ) : listings.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm text-muted-foreground">
              No properties yet. Add your first listing for {LISTING_CATEGORY_LABELS[category]}.
            </p>
            <Button type="button" className="mt-4" onClick={openCreate}>
              <Plus className="h-4 w-4" />
              New property
            </Button>
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                          {listing.imageUrls[0] ? (
                            <Image
                              src={listing.imageUrls[0]}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="64px"
                              unoptimized
                            />
                          ) : null}
                        </div>
                        <div>
                          <p className="font-medium">{listing.title}</p>
                          <p className="text-xs text-muted-foreground">{listing.slug}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{listing.type}</TableCell>
                    <TableCell className="max-w-[180px] truncate text-muted-foreground">
                      {listing.location}
                    </TableCell>
                    <TableCell className="whitespace-nowrap font-medium">
                      {isRental
                        ? formatRentPrice(listing.priceValue)
                        : formatSalePrice(listing.priceValue)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          listing.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {listing.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => openEdit(listing)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        <Button type="button" variant="ghost" size="sm" asChild>
                          <Link href={`/properties/${listing.slug}`} target="_blank">
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => void handleDelete(listing.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <AdminTablePagination
              page={page}
              totalPages={totalPages}
              totalItems={listings.length}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="flex max-h-[92vh] max-w-6xl flex-col gap-0 overflow-hidden p-0 sm:max-w-6xl">
          <DialogHeader className="shrink-0 border-b border-border px-6 py-5">
            <DialogTitle>{editingId ? "Edit property" : "New property"}</DialogTitle>
          </DialogHeader>

          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <aside className="shrink-0 border-b border-border bg-muted/25 px-6 py-5 lg:w-[min(100%,22rem)] lg:border-b-0 lg:border-r">
              <div className="lg:sticky lg:top-0">
                <ListingCardPreview category={category} form={form} />
              </div>
            </aside>

            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <Label>Photos (up to 20)</Label>
                  <ListingImagesDropzone
                    imageUrls={form.imageUrls}
                    uploading={uploading}
                    onUpload={(files) => void handleImagesUpload(files)}
                    onRemove={(url) =>
                      setForm((p) => ({
                        ...p,
                        imageUrls: p.imageUrls.filter((u) => u !== url),
                      }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="listing-title">Title</Label>
                    <Input
                      id="listing-title"
                      value={form.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-slug">URL slug</Label>
                    <Input
                      id="listing-slug"
                      value={form.slug}
                      onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-type">Property type</Label>
                    <Select
                      value={normalizePropertyType(form.type)}
                      onValueChange={(value) => setForm((p) => ({ ...p, type: value }))}
                    >
                      <SelectTrigger id="listing-type">
                        <SelectValue placeholder="Select property type" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROPERTY_TYPE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="listing-location">Location line</Label>
                    <Input
                      id="listing-location"
                      value={form.location}
                      onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                      placeholder="42 Beach Rd, Mosman NSW 2088"
                    />
                  </div>
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="listing-address">Address (sidebar heading)</Label>
                    <Input
                      id="listing-address"
                      value={form.address}
                      onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-state">State</Label>
                    <Input
                      id="listing-state"
                      value={form.state}
                      onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-city">City slug</Label>
                    <Input
                      id="listing-city"
                      value={form.city}
                      onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="grid gap-2">
                    <Label htmlFor="listing-beds">Bedrooms</Label>
                    <Input
                      id="listing-beds"
                      type="number"
                      min={0}
                      value={form.beds}
                      onChange={(e) => setForm((p) => ({ ...p, beds: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-baths">Bathrooms</Label>
                    <Input
                      id="listing-baths"
                      type="number"
                      min={0}
                      step={0.5}
                      value={form.baths}
                      onChange={(e) => setForm((p) => ({ ...p, baths: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-sqm">House area (m²)</Label>
                    <Input
                      id="listing-sqm"
                      type="number"
                      min={0}
                      value={form.sqm}
                      onChange={(e) => setForm((p) => ({ ...p, sqm: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-land-sqm">Land area (m²)</Label>
                    <Input
                      id="listing-land-sqm"
                      type="number"
                      min={0}
                      value={form.landSqm}
                      onChange={(e) => setForm((p) => ({ ...p, landSqm: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-parking">Parking</Label>
                    <Input
                      id="listing-parking"
                      type="number"
                      min={0}
                      value={form.parking}
                      onChange={(e) => setForm((p) => ({ ...p, parking: Number(e.target.value) }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-garage">Garage</Label>
                    <Input
                      id="listing-garage"
                      type="number"
                      min={0}
                      value={form.garage}
                      onChange={(e) => setForm((p) => ({ ...p, garage: Number(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="listing-price-value">
                      {isRental ? "Weekly rent (AUD)" : "Price (AUD)"}
                    </Label>
                    <Input
                      id="listing-price-value"
                      type="number"
                      min={0}
                      value={form.priceValue}
                      onChange={(e) => handlePriceValueChange(Number(e.target.value))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="listing-price-display">Display price</Label>
                    <Input
                      id="listing-price-display"
                      value={form.priceDisplay}
                      onChange={(e) => setForm((p) => ({ ...p, priceDisplay: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="listing-features">Features (comma-separated)</Label>
                  <Input
                    id="listing-features"
                    value={form.features}
                    onChange={(e) => setForm((p) => ({ ...p, features: e.target.value }))}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="listing-description">Description</Label>
                  <Textarea
                    id="listing-description"
                    rows={5}
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  />
                </div>

                {isRental ? (
                  <div className="space-y-4 rounded-xl border border-border bg-muted/20 p-4">
                    <p className="text-sm font-semibold">Booking sidebar (For Lease)</p>
                    <div className="grid gap-2">
                      <Label htmlFor="listing-tagline">Location tagline</Label>
                      <Input
                        id="listing-tagline"
                        value={form.locationTagline}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, locationTagline: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="grid gap-2">
                        <Label htmlFor="listing-checkin">Check in</Label>
                        <Input
                          id="listing-checkin"
                          value={form.checkInDisplay}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, checkInDisplay: e.target.value }))
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="listing-checkout">Check out</Label>
                        <Input
                          id="listing-checkout"
                          value={form.checkOutDisplay}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, checkOutDisplay: e.target.value }))
                          }
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="listing-guests">Guests</Label>
                        <Input
                          id="listing-guests"
                          type="number"
                          min={1}
                          value={form.maxGuests}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, maxGuests: Number(e.target.value) }))
                          }
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="listing-cancel-non">Non-refundable policy</Label>
                      <Input
                        id="listing-cancel-non"
                        value={form.cancellationNonRefundable}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, cancellationNonRefundable: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="listing-cancel-ref">Refundable policy</Label>
                      <Input
                        id="listing-cancel-ref"
                        value={form.cancellationRefundable}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, cancellationRefundable: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="listing-cancel-note">Refundable note</Label>
                      <Textarea
                        id="listing-cancel-note"
                        rows={2}
                        value={form.cancellationRefundableNote}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, cancellationRefundableNote: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="listing-urgency">Booking urgency message</Label>
                      <Textarea
                        id="listing-urgency"
                        rows={2}
                        value={form.bookingUrgencyMessage}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, bookingUrgencyMessage: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                  <div>
                    <p className="text-sm font-medium">Published</p>
                    <p className="text-xs text-muted-foreground">
                      Draft listings are hidden on the public site
                    </p>
                  </div>
                  <Switch
                    checked={form.status === "published"}
                    onCheckedChange={(checked) =>
                      setForm((p) => ({ ...p, status: checked ? "published" : "draft" }))
                    }
                  />
                </div>

                {error ? (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <DialogFooter className="shrink-0 border-t border-border px-6 py-4">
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
