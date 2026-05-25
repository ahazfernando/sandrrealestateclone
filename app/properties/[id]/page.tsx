import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyMasterview } from "@/components/property-masterview";
import { categoryToVariant } from "@/lib/listing-category";
import {
  getAllListingProperties,
  getListingsForVariant,
  getPropertyById,
} from "@/lib/get-property";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const all = await getAllListingProperties();
  return all.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: property.title,
    description: `${property.price} at ${property.location}. ${property.beds} beds, ${property.baths} baths.`,
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  const variant = property.listingCategory
    ? categoryToVariant(property.listingCategory)
    : "residential";
  const catalogue = await getListingsForVariant(variant);
  const others = catalogue.filter((p) => p.id !== id);
  const sameArea = others.filter(
    (p) =>
      (property.city && p.city === property.city) ||
      (property.state && p.state === property.state),
  );
  const similar = (sameArea.length > 0 ? sameArea : others).slice(0, 4);

  return (
    <main>
      <PropertyMasterview property={property} similar={similar} />
    </main>
  );
}
