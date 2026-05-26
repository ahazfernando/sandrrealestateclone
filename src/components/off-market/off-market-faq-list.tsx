"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/components/faq-section";
import { cn } from "@/lib/utils";

type OffMarketFaqListProps = {
  items: FaqItem[];
  className?: string;
  /** Highlights the item at this index (used in admin preview). */
  highlightIndex?: number | null;
  compact?: boolean;
};

export function OffMarketFaqList({
  items,
  className,
  highlightIndex = null,
  compact = false,
}: OffMarketFaqListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center text-sm text-muted-foreground">
        No FAQ items yet. Add a question and answer to see the preview.
      </p>
    );
  }

  return (
    <Accordion type="single" collapsible className={cn("w-full", className)} defaultValue="item-0">
      {items.map((faq, index) => (
        <AccordionItem
          key={`${faq.question}-${index}`}
          value={`item-${index}`}
          className={cn(
            highlightIndex === index && "rounded-xl border border-primary/30 bg-primary/5 px-3",
          )}
        >
          <AccordionTrigger
            className={cn(
              "text-left font-medium",
              compact ? "text-sm" : "text-base",
            )}
          >
            {faq.question || "Untitled question"}
          </AccordionTrigger>
          <AccordionContent
            className={cn(
              "leading-relaxed text-muted-foreground",
              compact ? "text-sm" : "text-sm",
            )}
          >
            {faq.answer || "Answer text will appear here."}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
