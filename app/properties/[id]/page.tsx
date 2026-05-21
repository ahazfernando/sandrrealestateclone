import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyMasterview } from "@/components/property-masterview";
import { getAllListingProperties, getPropertyById } from "@/lib/get-property";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getAllListingProperties().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: property.title,
    description: `${property.price}/month at ${property.location}. ${property.beds} beds, ${property.baths} baths.`,
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <main>
      <PropertyMasterview property={property} />
    </main>
  );
}
