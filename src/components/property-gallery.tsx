"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import navLogo from "@/logo/S&REstateAgentsLogoD1Z1.png";
import type { Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

type PropertyGalleryProps = {
  property: Property;
  className?: string;
};

export function PropertyGallery({ property, className }: PropertyGalleryProps) {
  const images = property.gallery;
  const [index, setIndex] = useState(0);

  const goPrev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden bg-muted lg:aspect-auto lg:min-h-[min(78vh,820px)]",
        className,
      )}
    >
      <Image
        src={images[index]}
        alt={`${property.title} — photo ${index + 1}`}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 62vw"
        priority
      />

      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous photo"
        className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next photo"
        className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 p-1.5 shadow-md">
        <Image
          src={navLogo}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
          aria-hidden
        />
      </div>
    </div>
  );
}
