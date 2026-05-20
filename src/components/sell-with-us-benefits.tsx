import { BarChart3, Camera, Handshake, Megaphone } from "lucide-react";

const benefits = [
  {
    icon: BarChart3,
    title: "Accurate Market Appraisal",
    description:
      "Data-driven pricing backed by local sales history so your property is positioned to attract the right buyers.",
  },
  {
    icon: Camera,
    title: "Premium Presentation",
    description:
      "Professional photography, styling guidance, and compelling copy that showcase your home at its best.",
  },
  {
    icon: Megaphone,
    title: "Targeted Marketing",
    description:
      "Multi-channel campaigns across digital, print, and our buyer network to maximise exposure from day one.",
  },
  {
    icon: Handshake,
    title: "Negotiation & Settlement",
    description:
      "Experienced agents guide offers, contracts, and settlement with clear communication at every milestone.",
  },
] as const;

export function SellWithUsBenefits() {
  return (
    <section className="border-t border-border bg-muted/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          Why sell with S&amp;R
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          A selling experience built around your goals
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-white p-6 transition hover:shadow-sm"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                <Icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-medium text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
