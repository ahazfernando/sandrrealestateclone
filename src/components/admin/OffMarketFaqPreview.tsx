"use client";

import type { FaqItem } from "@/components/faq-section";
import { OffMarketFaqList } from "@/components/off-market/off-market-faq-list";

type OffMarketFaqPreviewProps = {
  items: FaqItem[];
  highlightIndex?: number | null;
};

export function OffMarketFaqPreview({ items, highlightIndex = null }: OffMarketFaqPreviewProps) {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Off Market page preview
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Matches the FAQ accordion shown on the public Off Market page.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-muted/20 p-4 sm:p-5">
        <div className="mb-4 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
            FAQ
          </p>
          <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-foreground">
            Common questions
          </h3>
        </div>

        <OffMarketFaqList items={items} highlightIndex={highlightIndex} compact />
      </div>
    </div>
  );
}
