import { ClipboardCheck, KeyRound, Search, Sparkles } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    step: "01",
    title: "Register your brief",
    description:
      "Tell us your budget, suburbs, and property requirements. We keep your search confidential and criteria on file.",
  },
  {
    icon: Search,
    step: "02",
    title: "Curated introductions",
    description:
      "When a discreet listing matches your brief, we share a private briefing pack before any public launch.",
  },
  {
    icon: KeyRound,
    step: "03",
    title: "Private inspections",
    description:
      "View properties by appointment with qualified buyers only — no open crowds or campaign noise.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Negotiate with confidence",
    description:
      "Our agents guide offers and contracts with full transparency while protecting vendor and buyer privacy.",
  },
] as const;

export function OffMarketProcess() {
  return (
    <section className="border-t border-border bg-muted/15 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            How it works
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Access before the market does
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            Off-market is not a hidden list — it is a relationship-led process. We connect serious
            buyers with vendors who want discretion, speed, or privacy from day one.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, step, title, description }) => (
            <li
              key={step}
              className="group relative overflow-hidden rounded-2xl border border-border bg-muted/20 p-6 transition hover:border-foreground/15 hover:bg-muted/40"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-bold leading-none text-foreground/[0.04]"
              >
                {step}
              </span>
              <div className="relative">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
