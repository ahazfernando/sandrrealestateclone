"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Who can access off-market listings?",
    answer:
      "Registered buyers who have shared their brief and been qualified by our team. We match properties to budget, location, and timeline before sharing full details.",
  },
  {
    question: "Does off-market mean a discount?",
    answer:
      "Not necessarily. Many vendors choose discretion for privacy or timing — pricing reflects current market evidence, not a fire sale. Your agent will explain comparable sales with every briefing.",
  },
  {
    question: "How quickly will I hear about new stock?",
    answer:
      "When a listing aligns with your brief, we aim to contact you within 24 hours with a summary pack. High-demand briefs may receive multiple introductions in a single week.",
  },
  {
    question: "Can I sell my property off-market too?",
    answer:
      "Yes. Speak with our team about a discreet sale strategy — we can test buyer demand privately before committing to a full public campaign.",
  },
] as const;

export function OffMarketFaq() {
  return (
    <section className="border-t border-border bg-muted/20 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            FAQ
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Common questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="mt-10 w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
