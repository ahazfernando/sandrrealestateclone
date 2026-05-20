import Image from "next/image";
import { Building2, Handshake, LineChart, MapPinned } from "lucide-react";

import commercialAsset from "@/estateagents/RealEstateAsset.png";

const services = [
  {
    icon: Building2,
    title: "Office & Retail Leasing",
    description:
      "Strategic leasing across premium office towers, retail strips, and mixed-use developments tailored to your brand and growth plans.",
  },
  {
    icon: LineChart,
    title: "Investment Sales",
    description:
      "Institutional-grade marketing and negotiation for income-producing assets, development sites, and portfolio dispositions.",
  },
  {
    icon: MapPinned,
    title: "Site Acquisition",
    description:
      "Identify and secure high-potential commercial land with market intelligence, feasibility insight, and off-market access.",
  },
  {
    icon: Handshake,
    title: "Advisory & Valuation",
    description:
      "Independent advice on acquisitions, divestments, and capital strategy backed by rigorous market analysis.",
  },
] as const;

export function CommercialServicesSection() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              What we deliver
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Full-spectrum commercial expertise
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              From single-tenant fit-outs to portfolio transactions, our team partners with
              landlords, investors, and occupiers to unlock value at every stage of the commercial
              property lifecycle.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src={commercialAsset}
              alt="Commercial real estate professionals"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="border border-border bg-card p-6 transition hover:border-foreground/15"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-muted">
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
