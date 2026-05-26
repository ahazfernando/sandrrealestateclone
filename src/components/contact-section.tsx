"use client";

import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone, User } from "lucide-react";

import { FormFeedback } from "@/components/form-feedback";
import contactMapBg from "@/estateagents/ChatGPT Image May 19, 2026, 07_19_59 PM.png";
import { useFormSubmit } from "@/hooks/use-form-submit";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Office 4478, Ground floor, 470 St Kilda Road, Melbourne VIC 3004",
    href: undefined,
  },
  {
    icon: User,
    label: "Contact",
    value: "Sam Wijetunga",
    href: undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0430 143 660",
    href: "tel:+61430143660",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@sandrestateagents.com.au",
    href: "mailto:info@sandrestateagents.com.au",
  },
] as const;

export function ContactSection() {
  const { onFormSubmit, status, errorMessage, isSubmitting } = useFormSubmit("consultation");

  return (
    <section
      id="contact"
      className="relative mt-24 overflow-hidden bg-[#070A0D] py-20 text-white sm:py-24"
    >
      <div aria-hidden className="absolute inset-0">
        <Image src={contactMapBg} alt="" fill className="object-cover opacity-90" sizes="100vw" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
            Get In Touch
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Let&apos;s Find You
            <br />
            The Perfect Home.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Speak to our team about buying, selling, or renting. We&apos;re here to guide you
            through every step of your property journey.
          </p>

          <ul className="mt-10 space-y-5">
            {contactInfo.map((item) => (
              <li key={item.label} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#070A0D]">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block text-sm font-medium text-white transition hover:text-white/80"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form
          className="rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-lg md:p-10"
          onSubmit={onFormSubmit}
          noValidate
        >
          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Request A Consultation
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">We&apos;ll respond within 24 hours.</p>

          <div className="mt-6 space-y-4">
            <input
              type="text"
              name="fullName"
              placeholder="Your Name"
              autoComplete="name"
              required
              disabled={isSubmitting}
              className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground disabled:opacity-60"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground disabled:opacity-60"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone"
              autoComplete="tel"
              disabled={isSubmitting}
              className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground disabled:opacity-60"
            />
            <input
              type="text"
              name="propertyInterest"
              placeholder="Property Interest"
              disabled={isSubmitting}
              className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground disabled:opacity-60"
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={3}
              disabled={isSubmitting}
              className="w-full resize-none border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground disabled:opacity-60"
            />
          </div>

          <FormFeedback status={status} errorMessage={errorMessage} />

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Send Message"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
