"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { FormFeedback } from "@/components/form-feedback";
import { useFormSubmit } from "@/hooks/use-form-submit";
import logo from "@/logo/S&REstateAgentsLogoD1Z1.png";

const inputClassName =
  "w-full rounded-xl border border-border bg-muted px-4 py-3.5 text-sm text-foreground placeholder:text-xs placeholder:font-medium placeholder:uppercase placeholder:tracking-[0.18em] placeholder:text-muted-foreground outline-none transition focus:border-foreground/25 focus:bg-muted/80 focus:ring-2 focus:ring-foreground/10";

export function RequestAppraisalForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { onFormSubmit, status, errorMessage, isSubmitting, clearFeedback } =
    useFormSubmit("residential-appraisal");

  const handleClear = () => {
    formRef.current?.reset();
    clearFeedback();
  };

  return (
    <section
      id="appraisal-form"
      className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <div className="lg:pt-4">
          <Image
            src={logo}
            alt="S&R Estate Agents"
            width={56}
            height={56}
            className="h-12 w-auto object-contain sm:h-14"
          />

          <p className="mt-8 flex items-center gap-1.5 text-sm font-medium text-foreground">
            Free Property Appraisal
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
          </p>

          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            Know What Your Home Is Really Worth
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            Get a clear, no-obligation market appraisal backed by local sales data and years of
            Melbourne expertise. Whether you&apos;re selling soon or planning ahead, we&apos;ll give
            you the numbers and the confidence to move forward.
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
              placeholder="Address"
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
            placeholder="Message"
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
              {isSubmitting ? "Submitting…" : "Request Appraisal"}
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
