import type { FaqItem } from "@/components/faq-section";
import { OffMarketFaqList } from "@/components/off-market/off-market-faq-list";
import { DEFAULT_OFF_MARKET_FAQS, getPublishedOffMarketFaqs } from "@/lib/off-market-faq";

type OffMarketFaqProps = {
  /** Pre-fetched items from the server. Falls back to built-in defaults. */
  faqs?: FaqItem[];
};

export async function OffMarketFaq({ faqs: prefetched }: OffMarketFaqProps = {}) {
  let faqs = prefetched;
  if (!faqs) {
    try {
      faqs = await getPublishedOffMarketFaqs();
    } catch {
      faqs = DEFAULT_OFF_MARKET_FAQS;
    }
  }

  return (
    <section
      id="faq"
      className="border-t border-border bg-muted/20 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            FAQ
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Common questions
          </h2>
        </div>
        <div className="mt-10">
          <OffMarketFaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}
