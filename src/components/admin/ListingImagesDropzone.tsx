"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { CloudUpload, GripVertical, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BLOG_IMAGE_ACCEPT, BLOG_IMAGE_EXTENSIONS_LABEL } from "@/lib/blog-image-upload";
import { cn } from "@/lib/utils";

const MAX_IMAGES = 20;

type ListingImagesDropzoneProps = {
  imageUrls: string[];
  uploading?: boolean;
  disabled?: boolean;
  onUpload: (files: File[]) => void | Promise<void>;
  onRemove: (url: string) => void;
  onReorder?: (urls: string[]) => void;
};

export function ListingImagesDropzone({
  imageUrls,
  uploading = false,
  disabled = false,
  onUpload,
  onRemove,
}: ListingImagesDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const atLimit = imageUrls.length >= MAX_IMAGES;
  const isDisabled = disabled || uploading || atLimit;

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files?.length || isDisabled) return;
      const remaining = MAX_IMAGES - imageUrls.length;
      onUpload(Array.from(files).slice(0, remaining));
    },
    [imageUrls.length, isDisabled, onUpload],
  );

  return (
    <div className="space-y-4">
      {imageUrls.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {imageUrls.map((url, index) => (
            <div
              key={url}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/30"
            >
              <Image
                src={url}
                alt={`Property image ${index + 1}`}
                fill
                className="object-cover"
                sizes="160px"
                unoptimized
              />
              <div className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-md bg-black/50 text-white">
                <GripVertical className="h-3.5 w-3.5" />
              </div>
              <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                {index === 0 ? "Hero" : index + 1}
              </span>
              <button
                type="button"
                onClick={() => onRemove(url)}
                disabled={disabled || uploading}
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100"
                aria-label="Remove image"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      ) : null}

      <p className="text-xs text-muted-foreground">
        {imageUrls.length} / {MAX_IMAGES} images - first image is the listing card hero.
      </p>

      <div
        role="button"
        tabIndex={isDisabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          if (!isDisabled) setDragOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isDisabled) setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => {
          if (!isDisabled) inputRef.current?.click();
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors",
          dragOver
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/20 hover:border-foreground/25 hover:bg-muted/35",
          isDisabled && "pointer-events-none opacity-60",
        )}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background shadow-sm">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          ) : (
            <CloudUpload className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
          )}
        </div>
        <p className="mt-3 text-sm font-semibold text-foreground">
          {atLimit ? "Maximum images reached" : "Upload property photos"}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Drag &amp; drop up to {MAX_IMAGES} images - {BLOG_IMAGE_EXTENSIONS_LABEL}, 10 MB each
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4 rounded-lg"
          disabled={isDisabled}
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          Browse Files
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={BLOG_IMAGE_ACCEPT}
          multiple
          className="sr-only"
          disabled={isDisabled}
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
