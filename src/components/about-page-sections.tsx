import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, Globe2, Home, KeyRound, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import colomboPortCity from "@/home/ColomboPortCity.jpeg";
import heroBackground from "@/home/generate_me_this_image_2K_202605222145.jpeg";
import familyImage from "@/home/FamilyImageD1.jpeg";
import { teamMembers } from "@/lib/team-members";
import { cn } from "@/lib/utils";

const founders = [
  {
    name: "Sarah Richardson",
    role: "Co-Founder & Principal",
    image: agent01,
    bio: "Two decades guiding Melbourne families through premium residential sales with clarity, discretion, and results that speak for themselves.",
    quote: "Every home has a story, our job is to tell it with integrity.",
  },
  {
    name: "Michael Reynolds",
    role: "Co-Founder & Director",
    image: agent02,
    bio: "Built S&R on local market intelligence and a client-first culture that values transparency from first conversation to settlement day.",
    quote: "Trust is earned in the details, not the pitch.",
  },
] as const;

type AboutService = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  image?: StaticImageData;
  imageAlt?: string;
};

const services: AboutService[] = [
  {
    icon: Home,
    title: "Residential Sales",
    description:
      "Tailored campaigns for owner-occupiers and investors, from appraisal through negotiation to settlement.",
    href: "/sell-with-us",
  },
  {
    icon: Globe2,
    title: "Investment Overseas",
    description:
      "Curated international opportunities with local due diligence and end-to-end advisory support.",
    href: "/off-market",
    image: colomboPortCity,
    imageAlt: "Overseas investment property briefing",
  },
  {
    icon: KeyRound,
    title: "Property Management",
    description:
      "Proactive leasing, inspections, and tenant relations that protect your asset and maximise returns.",
    href: "/property-management-faq",
  },
  {
    icon: ClipboardList,
    title: "Market Appraisals",
    description:
      "Evidence-based valuations grounded in comparable sales and current demand across Victoria.",
    href: "/request-appraisal",
  },
];

const milestones = [
  { year: "2008", label: "S&R founded in Melbourne's Bayside corridor" },
  { year: "2014", label: "Commercial division launched for office & retail assets" },
  { year: "2019", label: "Property management portfolio surpasses 500 doors" },
  { year: "2024", label: "Recognised among Victoria's leading boutique agencies" },
] as const;

export function AboutCompanySection() {
  return (
    <section
      id="company"
      className="scroll-mt-28 border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <div className="lg:flex lg:flex-col lg:justify-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Our Company
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Where life grows in every detail
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              S&amp;R Estate Agents was founded on a simple belief: exceptional property experiences
              come from listening first. We combine local expertise with refined marketing to help
              clients buy, sell, lease, and invest with confidence across Melbourne, Victoria.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Whether you are searching for a family home, divesting a commercial asset, or building
              a rental portfolio, our team delivers transparent advice and seamless execution at
              every step.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#founders"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-4 py-2 text-xs font-medium text-foreground transition hover:bg-muted"
              >
                Meet the founders
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:opacity-90"
              >
                Our services
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative flex h-full min-h-0 flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-auto lg:min-h-[280px] lg:flex-1">
              <Image
                src={heroBackground}
                alt="Luxury residential property"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutStorySection() {
  return (
    <section className="border-t border-border bg-muted/25 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[400px]">
          <Image
            src={familyImage}
            alt="Clients at home"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Our story
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built in Melbourne, trusted across Victoria
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            From a single Bayside office to a full-service agency, we have grown by staying close to
            our clients, not by chasing volume for its own sake.
          </p>
          <ol className="mt-10 space-y-0">
            {milestones.map((item, index) => (
              <li
                key={item.year}
                className={cn(
                  "grid grid-cols-[4.5rem_1fr] gap-4 border-l-2 border-border py-5 pl-6",
                  index === 0 && "border-l-primary",
                )}
              >
                <span className="font-display text-lg font-bold text-foreground">{item.year}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{item.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function AboutFoundersSection() {
  return (
    <section
      id="founders"
      className="scroll-mt-28 border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              The Founders
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Leadership with local roots
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Sarah and Michael established S&amp;R to offer a more personal alternative to
              volume-driven agencies, where every vendor and buyer works directly with principals
              who know their market.
            </p>
          </div>
          <Link
            href="/about/founders"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-muted-foreground"
          >
            Full founders page
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {founders.map((founder, index) => (
            <article
              key={founder.name}
              className={cn(
                "group overflow-hidden rounded-2xl border border-border bg-card shadow-card",
                index === 0 && "lg:row-span-1",
              )}
            >
              <div className="relative aspect-[6/5] overflow-hidden sm:aspect-[16/11]">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <blockquote className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="font-display text-lg italic leading-snug text-white/95 sm:text-xl">
                    &ldquo;{founder.quote}&rdquo;
                  </p>
                </blockquote>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-foreground">{founder.name}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {founder.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
                  {founder.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutTeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-28 border-t border-border bg-muted/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Our Team
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Specialists across every discipline
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              Sales consultants, leasing experts, commercial advisors, and property managers united
              by a commitment to exceptional client outcomes.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>{teamMembers.length} team members</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-2xl border border-border bg-white transition hover:shadow-md"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-base font-semibold text-white">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-white/75">
                    {member.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about/team"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
          >
            View full team directory
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AboutServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-28 border-t border-border bg-muted/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Our Services
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Full-spectrum property expertise
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
              One agency for residential sales, overseas investment, leasing, and management so your
              strategy stays coherent across every asset class.
            </p>
          </div>
          <Link
            href="/about/services"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition hover:border-foreground/20 hover:bg-muted/50"
          >
            View all services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:gap-8">
          {services.map(({ icon: Icon, title, description, href, image, imageAlt }, index) => (
            <Link
              key={title}
              href={href}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-lg"
            >
              {image ? (
                <div className="relative h-40 w-full shrink-0 sm:h-44">
                  <Image
                    src={image}
                    alt={imageAlt ?? title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent"
                  />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-foreground/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-background backdrop-blur-sm">
                    <Globe2 className="h-3 w-3" aria-hidden />
                    Global
                  </span>
                </div>
              ) : null}

              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-foreground text-background shadow-md transition group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <span
                    aria-hidden
                    className="rounded-full bg-muted px-3 py-1 font-display text-sm font-bold tabular-nums text-foreground/25 transition group-hover:bg-foreground/5 group-hover:text-foreground/40"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition group-hover:border-foreground/20 group-hover:bg-foreground group-hover:text-background">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutCtaSection() {
  return (
    <section className="border-t border-border bg-muted/25 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[240px] lg:min-h-[320px]">
            <Image
              src={heroBackground}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div aria-hidden className="absolute inset-0 bg-black/40" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
              Work with us
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to talk property?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Book a consultation or request an appraisal. Our team responds within one business
              day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/request-appraisal"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                Request appraisal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
