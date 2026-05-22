"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { FormFeedback } from "@/components/form-feedback";
import { useFormSubmit } from "@/hooks/use-form-submit";
import type { InquirySource } from "@/lib/inquiries";
import logo from "@/logo/S&REstateAgentsLogoD1Z1.png";

const inputClassName =
  "w-full rounded-xl border border-border bg-muted px-4 py-3.5 text-sm text-foreground placeholder:text-xs placeholder:font-medium placeholder:uppercase placeholder:tracking-[0.18em] placeholder:text-muted-foreground outline-none transition focus:border-foreground/25 focus:bg-muted/80 focus:ring-2 focus:ring-foreground/10";

type InquiryFormSectionProps = {
  id?: string;
  formSource: InquirySource;
  eyebrow: string;
  title: string;
  description: string;
  messagePlaceholder: string;
  submitLabel: string;
  showTitleArrow?: boolean;
};

export function InquiryFormSection({
  id = "inquiry-form",
  formSource,
  eyebrow,
  title,
  description,
  messagePlaceholder,
  submitLabel,
  showTitleArrow = false,
}: InquiryFormSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const { onFormSubmit, status, errorMessage, isSubmitting, clearFeedback } =
    useFormSubmit(formSource);

  const handleClear = () => {
    formRef.current?.reset();
    clearFeedback();
  };

  return (
    <section id={id} className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <div className="lg:pt-4">
          <Image
            src={logo}
            alt="S&R Estate Agents"
            width={56}
            height={56}
            className="h-12 w-auto object-contain sm:h-14"
          />
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-4 flex flex-wrap items-center gap-2 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:gap-3 sm:text-5xl lg:text-[3.25rem]">
            <span>{title}</span>
            {showTitleArrow ? (
              <ArrowUpRight
                className="h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10"
                strokeWidth={1.75}
                aria-hidden
              />
            ) : null}
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            {description}
          </p>
        </div>

        <form ref={formRef} className="space-y-3 sm:space-y-4" onSubmit={onFormSubmit} noValidate>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            autoComplete="name"
            required
            disabled={isSubmitting}
            className={inputClassName}
          />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              autoComplete="tel"
              disabled={isSubmitting}
              className={inputClassName}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <input
              type="text"
              name="address"
              placeholder="Property Address"
              autoComplete="street-address"
              disabled={isSubmitting}
              className={inputClassName}
            />
            <input
              type="text"
              name="suburb"
              placeholder="Suburb"
              autoComplete="address-level2"
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <textarea
            name="message"
            placeholder={messagePlaceholder}
            rows={6}
            disabled={isSubmitting}
            className={`${inputClassName} resize-none`}
          />

          <FormFeedback status={status} errorMessage={errorMessage} />

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting…" : submitLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center rounded-xl border border-border bg-white px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition hover:bg-muted"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
