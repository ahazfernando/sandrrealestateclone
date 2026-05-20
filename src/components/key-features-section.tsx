import { Building2, Clock, CreditCard, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Available 24/7",
    description:
      "Get answers and support whenever you need them — from first inquiry to closing day.",
  },
  {
    icon: Building2,
    title: "Verified Listings",
    description:
      "Browse properties that are checked for accuracy, so you spend time only on real opportunities.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Agents",
    description:
      "Work with licensed professionals who understand local markets and negotiate on your behalf.",
  },
  {
    icon: CreditCard,
    title: "Secure Transactions",
    description:
      "Transparent offers, protected payments, and clear documentation through every step of the sale.",
  },
] as const;

export function KeyFeaturesSection() {
  return (
    <section className="border-t border-border bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto w-full max-w-screen-2xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="text-sm font-medium tabular-nums text-muted-foreground">03</span>
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs tabular-nums text-muted-foreground/60">02 · 04</span>
            </div>

            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              / Key Features
            </p>

            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Find your dream home with confidence
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base lg:pb-2">
            Whether you&apos;re buying your first home or expanding your portfolio, Opulent pairs
            exceptional properties with expert guidance, so every decision feels informed and
            secure.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-[0_12px_40px_-24px_rgba(0,0,0,0.12)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
