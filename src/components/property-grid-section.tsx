import { PropertyListingCard } from "@/components/listings/property-listing-card";
import type { Property } from "@/lib/properties";

type PropertyGridSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  properties: Property[];
  badge?: string;
};

export function PropertyGridSection({
  eyebrow,
  title,
  description,
  properties,
  badge,
}: PropertyGridSectionProps) {
  return (
    <section className="border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-[11px]">
            {eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px] sm:leading-7">
            {description}
          </p>
          {badge && (
            <span className="mt-5 inline-block rounded-full border border-border bg-muted px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyListingCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
