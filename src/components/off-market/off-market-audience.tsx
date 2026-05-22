import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Home, Search } from "lucide-react";

import buyersImage from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import sellersImage from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";

const paths = [
  {
    icon: Search,
    eyebrow: "For buyers",
    title: "Find your next home before it lists",
    description:
      "Join our buyer register for early access to discreet stock across Bayside, inner-east, and premium Melbourne corridors.",
    image: buyersImage,
    cta: { label: "Register as a buyer", href: "#register" },
  },
  {
    icon: Home,
    eyebrow: "For sellers",
    title: "Sell with privacy and control",
    description:
      "Test the market quietly with qualified buyers first. Ideal for renovations, relocations, or vendors who value discretion.",
    image: sellersImage,
    cta: { label: "Discuss a discreet sale", href: "/sell-with-us" },
  },
] as const;

export function OffMarketAudience() {
  return (
    <section className="border-t border-border bg-muted/25 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Two paths
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for buyers and sellers alike
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {paths.map(({ icon: Icon, eyebrow, title, description, image, cta }) => (
            <article
              key={eyebrow}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-foreground">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                  {eyebrow}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <Link
                  href={cta.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-muted-foreground"
                >
                  {cta.label}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
