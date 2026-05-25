import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  Bed,
  Bookmark,
  Car,
  ChevronDown,
  Clock,
  Flag,
  MoreHorizontal,
  Share2,
  Square,
} from "lucide-react";

import propertyHeroBackdrop from "@/assets/realtorteam/6181ff8342d912a3ef2e960d931d32cd.webp";
import { HeroNavBar } from "@/components/hero-nav-bar";
import { PropertyListingCard } from "@/components/listings/property-listing-card";
import { PropertyRealtorsSection } from "@/components/property-realtors-section";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { categoryToVariant } from "@/lib/listing-category";
import { formatAudRentWeekly, formatAudSalePrice } from "@/lib/currency";
import { getPropertyImageSrc } from "@/lib/listing-mappers";
import { getPropertyGalleryImages, type Property } from "@/lib/properties";

type PropertyMasterviewProps = {
  property: Property;
  similar?: Property[];
};

function formatMetricCount(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

function formatSqm(value: number): string {
  if (!value) return "—";
  return `${value.toLocaleString("en-AU")} m²`;
}

function PropertyBreadcrumb({ property }: { property: Property }) {
  return (
    <Breadcrumb>
      <BreadcrumbList className="text-xs sm:text-sm">
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/" className="text-white/85 transition hover:text-white">
              Home
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="text-white/50 [&>svg]:text-white/50" />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/#properties" className="text-white/85 transition hover:text-white">
              Properties
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="text-white/50 [&>svg]:text-white/50" />
        <BreadcrumbItem>
          <BreadcrumbPage className="max-w-[12rem] truncate font-medium text-white sm:max-w-xs">
            {property.title}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export function PropertyMasterview({ property, similar = [] }: PropertyMasterviewProps) {
  const galleryImages = getPropertyGalleryImages(property, 5);
  const listingVariant = property.listingCategory
    ? categoryToVariant(property.listingCategory)
    : "residential";
  const isRental = property.isRental ?? false;
  const displayPrice = isRental
    ? formatAudRentWeekly(property.priceValue)
    : formatAudSalePrice(property.priceValue);
  const description =
    property.description ??
    `${property.type} at ${property.location}. This ${property.beds}-bedroom, ${property.baths}-bathroom home offers ${property.sqm} m² of living space. Ideal for families and professionals seeking a premium address.`;

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Hero backdrop visible behind overlapping content */}
      <div id="page-hero" className="relative h-[min(38vh,360px)] w-full sm:h-[400px] lg:h-[460px]">
        <Image
          src={propertyHeroBackdrop}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div aria-hidden className="absolute inset-0 bg-black/55" />
        <HeroNavBar activeLabel="Residential" solid />

        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1400px] px-4 pb-8 sm:px-8 lg:px-10 lg:pb-10">
          <PropertyBreadcrumb property={property} />
        </div>
      </div>

      {/* Main content pulled up over hero */}
      <div className="relative z-20 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        <div className="-mt-[7.5rem] sm:-mt-32 lg:-mt-36">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
            <div>
              <div
                className="grid grid-cols-3 grid-rows-2 gap-3 rounded-2xl p-4"
                style={{ background: "#f4f1ec" }}
              >
                <div className="relative col-span-1 row-span-2 min-h-[280px] overflow-hidden rounded-xl sm:min-h-[360px] lg:min-h-[440px]">
                  <Image
                    src={galleryImages[0]}
                    alt={`${property.title} exterior`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 280px"
                    priority
                    unoptimized={typeof galleryImages[0] === "string"}
                  />
                </div>
                {galleryImages.slice(1, 5).map((img, i) => (
                  <div
                    key={`${getPropertyImageSrc(img)}-${i}`}
                    className="relative min-h-[140px] overflow-hidden rounded-xl sm:min-h-[170px] lg:min-h-[210px]"
                  >
                    <Image
                      src={img}
                      alt={`${property.title} photo ${i + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 33vw, 200px"
                      unoptimized={typeof img === "string"}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start justify-between gap-4 lg:mt-10">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                    {property.title}
                  </h1>
                  <p className="mt-1 text-sm text-neutral-500">{property.location}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100"
                    aria-label="Share property"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <div className="relative">
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs text-white">
                      Saved
                    </span>
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100"
                      aria-label="Saved property"
                    >
                      <Bookmark className="h-4 w-4 fill-amber-600 text-amber-600" />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100"
                    aria-label="More options"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 divide-x divide-y divide-neutral-200 rounded-2xl border border-neutral-200 sm:grid-cols-5 sm:divide-y-0 lg:mt-10">
                <Feature
                  icon={<Bed className="h-4 w-4" />}
                  label="Bedroom"
                  value={formatMetricCount(property.beds)}
                />
                <Feature
                  icon={<Bath className="h-4 w-4" />}
                  label="Bathroom"
                  value={formatMetricCount(property.baths)}
                />
                <Feature
                  icon={<Square className="h-4 w-4" />}
                  label="House Area"
                  value={formatSqm(property.sqm)}
                />
                <Feature
                  icon={<Car className="h-4 w-4" />}
                  label="Parking"
                  value={formatMetricCount(property.parking)}
                />
                <Feature
                  icon={<Square className="h-4 w-4" />}
                  label="Land Area"
                  value={formatSqm(property.landSqm ?? 0)}
                />
              </div>

              <div className="mt-8 lg:mt-10">
                <h2 className="text-lg font-semibold lg:text-xl">Description</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  {description}{" "}
                  <button type="button" className="font-medium text-neutral-900 underline">
                    Show More
                  </button>
                </p>
              </div>

              {similar.length > 0 && (
                <div className="mt-10 lg:mt-12">
                  <h2 className="mb-4 text-lg font-semibold lg:text-xl">
                    Properties available in the same area
                  </h2>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {similar.map((p) => (
                      <PropertyListingCard
                        key={p.id}
                        property={p}
                        variant={listingVariant}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] lg:sticky lg:top-28 lg:p-7">
              <h3 className="text-xl font-semibold leading-snug">{property.address}</h3>
              <p className="mt-2 font-medium text-neutral-800">{property.title}</p>
              <p className="mt-1 text-sm text-neutral-500">{property.location}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                  {property.type}
                </span>
                {property.locationTagline ? (
                  <span className="text-xs text-neutral-500">{property.locationTagline}</span>
                ) : null}
              </div>
              <p className="mt-4 text-lg font-semibold">{displayPrice}</p>

              <PropertySidebarSpecs
                property={property}
                isCommercial={listingVariant === "commercial"}
              />

              {isRental ? (
                <>
                  <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-neutral-200 text-sm">
                    <div className="border-r border-neutral-200 p-3">
                      <div className="text-xs font-medium">Check In</div>
                      <div className="mt-1 text-neutral-500">{property.checkInDisplay ?? "—"}</div>
                    </div>
                    <div className="p-3">
                      <div className="text-xs font-medium">Check Out</div>
                      <div className="mt-1 text-neutral-500">{property.checkOutDisplay ?? "—"}</div>
                    </div>
                    <div className="col-span-2 flex items-center justify-between border-t border-neutral-200 p-3">
                      <div>
                        <div className="text-xs font-medium">Guests</div>
                        <div className="mt-1 text-neutral-500">{property.maxGuests ?? 3} Guest</div>
                      </div>
                      <ChevronDown className="h-4 w-4 text-neutral-500" />
                    </div>
                  </div>

                  <h4 className="mt-5 font-semibold">Cancellation Polices</h4>
                  <div className="mt-3 divide-y divide-neutral-200 rounded-xl border border-neutral-200">
                    <div className="p-3 text-sm">
                      {property.cancellationNonRefundable ??
                        `Non-Refundable - ${displayPrice} Total`}
                    </div>
                    <div className="p-3 text-sm">
                      <div>
                        {property.cancellationRefundable ?? `Refundable - ${displayPrice} Total`}
                      </div>
                      <p className="mt-2 text-xs text-neutral-500">
                        {property.cancellationRefundableNote ??
                          "Free cancellation before your visit date; after that, the reservation is non-refundable."}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm text-neutral-500">
                  Contact S&amp;R Estate Agents to arrange a private inspection or request a
                  contract of sale.
                </p>
              )}

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-neutral-500">Total Before Taxes:</span>
                <span className="font-semibold">{displayPrice}</span>
              </div>

              <Link
                href="/#contact"
                className="mt-4 block w-full rounded-xl bg-neutral-900 py-3.5 text-center font-medium text-white transition hover:opacity-90"
              >
                {isRental ? "Book a Visit" : "Enquire Now"}
              </Link>

              {isRental && property.bookingUrgencyMessage ? (
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-neutral-200 p-3 text-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                    <Clock className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-neutral-600">{property.bookingUrgencyMessage}</p>
                </div>
              ) : null}

              <button
                type="button"
                className="mx-auto mt-3 flex items-center gap-2 text-xs text-neutral-500"
              >
                <Flag className="h-3.5 w-3.5" /> Report this listing
              </button>
            </aside>
          </div>
        </div>

        <div className="pb-16 lg:pb-20">
          <PropertyRealtorsSection />
        </div>
      </div>
    </div>
  );
}

function Feature({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col px-4 py-3">
      <span className="text-xs text-neutral-500">{label}</span>
      <span className="mt-1 flex items-center gap-2 text-sm font-medium">
        {icon}
        {value}
      </span>
    </div>
  );
}

function SidebarSpec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 px-3 py-2.5">
      <span className="text-[11px] text-neutral-500">{label}</span>
      <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-neutral-900">
        {icon}
        {value}
      </span>
    </div>
  );
}

function PropertySidebarSpecs({
  property,
  isCommercial,
}: {
  property: Property;
  isCommercial: boolean;
}) {
  const specs = isCommercial
    ? [
        {
          icon: <Square className="h-3.5 w-3.5 text-neutral-500" />,
          label: "House Area",
          value: formatSqm(property.sqm),
        },
        {
          icon: <Square className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Land Area",
          value: formatSqm(property.landSqm ?? 0),
        },
        {
          icon: <Car className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Parking",
          value: formatMetricCount(property.parking),
        },
      ]
    : [
        {
          icon: <Bed className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Bedrooms",
          value: formatMetricCount(property.beds),
        },
        {
          icon: <Bath className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Bathrooms",
          value: formatMetricCount(property.baths),
        },
        {
          icon: <Square className="h-3.5 w-3.5 text-neutral-500" />,
          label: "House Area",
          value: formatSqm(property.sqm),
        },
        {
          icon: <Car className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Parking",
          value: formatMetricCount(property.parking),
        },
        {
          icon: <Square className="h-3.5 w-3.5 text-neutral-500" />,
          label: "Land Area",
          value: formatSqm(property.landSqm ?? 0),
        },
      ];

  return (
    <div className="mt-4 grid grid-cols-2 gap-2.5">
      {specs.map((spec) => (
        <SidebarSpec key={spec.label} icon={spec.icon} label={spec.label} value={spec.value} />
      ))}
    </div>
  );
}
