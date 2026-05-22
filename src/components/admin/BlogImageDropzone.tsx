"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { CloudUpload, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BLOG_IMAGE_ACCEPT, BLOG_IMAGE_EXTENSIONS_LABEL } from "@/lib/blog-image-upload";
import { cn } from "@/lib/utils";

type BlogImageDropzoneProps = {
  imageUrl?: string;
  uploading?: boolean;
  disabled?: boolean;
  onUpload: (file: File) => void | Promise<void>;
};

export function BlogImageDropzone({
  imageUrl,
  uploading = false,
  disabled = false,
  onUpload,
}: BlogImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (!file || uploading || disabled) return;
      void onUpload(file);
    },
    [disabled, onUpload, uploading],
  );

  const isDisabled = disabled || uploading;

  return (
    <div className="space-y-3">
      {imageUrl ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted/30">
          <Image
            src={imageUrl}
            alt="Blog featured image preview"
            fill
            className="object-cover"
            sizes="(max-width: 672px) 100vw, 672px"
            unoptimized={imageUrl.startsWith("http")}
          />
        </div>
      ) : null}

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
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-colors",
          dragOver
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/20 hover:border-foreground/25 hover:bg-muted/35",
          isDisabled && "pointer-events-none opacity-60",
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-sm">
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          ) : (
            <CloudUpload className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} />
          )}
        </div>
        <p className="mt-4 text-sm font-semibold text-foreground">
          Choose a file or drag &amp; drop it here
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {BLOG_IMAGE_EXTENSIONS_LABEL} formats, up to 10 MB
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-5 rounded-lg"
          disabled={isDisabled}
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          Browse File
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={BLOG_IMAGE_ACCEPT}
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
