import Image from "next/image";

import agent01 from "@/estateagents/RealEstateAgent01.jpg";
import agent02 from "@/estateagents/RealEstateAgent02.webp";
import heroBackground from "@/home/Give_the_image_again_2K_202605182232.jpeg";
import { teamMembers } from "@/lib/team-members";

const founders = [
  {
    name: "Sarah Richardson",
    role: "Co-Founder & Principal",
    image: agent01,
    bio: "Two decades guiding Melbourne families through premium residential sales with clarity, discretion, and results.",
  },
  {
    name: "Michael Reynolds",
    role: "Co-Founder & Director",
    image: agent02,
    bio: "Built S&R on local market intelligence and a client-first culture that values transparency at every stage.",
  },
] as const;

const services = [
  {
    title: "Residential Sales",
    description:
      "Tailored campaigns for owner-occupiers and investors, from appraisal through negotiation to settlement.",
  },
  {
    title: "Commercial Advisory",
    description:
      "Office, retail, and industrial leasing and divestment strategies aligned with your portfolio goals.",
  },
  {
    title: "Property Management",
    description:
      "Proactive leasing, inspections, and tenant relations that protect your asset and maximise returns.",
  },
  {
    title: "Market Appraisals",
    description:
      "Evidence-based valuations grounded in comparable sales and current demand across Victoria.",
  },
] as const;

export function AboutCompanySection() {
  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            Our Company
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Where life grows in every detail
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            S&amp;R Estate Agents was founded on a simple belief: exceptional property experiences
            come from listening first. We combine local expertise with refined marketing to help
            clients buy, sell, lease, and invest with confidence across Melbourne and Victoria.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            Whether you are searching for a family home, divesting a commercial asset, or building a
            rental portfolio, our team delivers transparent advice and seamless execution at every
            step.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={heroBackground}
            alt="Luxury residential property"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

export function AboutFoundersSection() {
  return (
    <section
      id="founders"
      className="scroll-mt-28 border-t border-border bg-muted/30 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          The Founders
        </p>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Leadership with local roots
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {founders.map((founder) => (
            <article
              key={founder.name}
              className="overflow-hidden rounded-2xl border border-border bg-white"
            >
              <div className="relative aspect-[5/4]">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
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
      className="scroll-mt-28 border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          Our Team
        </p>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Specialists across every discipline
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
          A multidisciplinary team of sales consultants, leasing experts, commercial advisors, and
          property managers, united by a commitment to exceptional client outcomes.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {teamMembers.map((member) => (
            <article key={member.name} className="text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="200px"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">{member.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{member.role}</p>
            </article>
          ))}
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
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
          Our Services
        </p>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Full-spectrum property expertise
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-border bg-white p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
