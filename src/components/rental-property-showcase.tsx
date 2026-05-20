import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import showcaseImage from "@/assets/rentalpage/eec8dfedb4e84597c3ad7b41432e4a55 1.png";
import galleryOne from "@/personalresidence/47120029fa623a7c04f3c6ca1c675f8b.webp";
import galleryTwo from "@/personalresidence/b829dd6dd3c7ae7d88236bf28ac2e14b.webp";
import galleryThree from "@/personalresidence/c1a558441056f1e149d14fc779e17cc8.jpg";

const galleryImages = [
  { src: galleryOne, alt: "Modern rental living room" },
  { src: galleryTwo, alt: "Bright rental interior with natural light" },
  { src: galleryThree, alt: "Stylish rental dining and lounge area" },
] as const;

export function RentalPropertyShowcase() {
  return (
    <section className="relative overflow-x-clip bg-white px-5 py-16 sm:px-8 sm:py-20 lg:overflow-visible lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] sm:max-w-xs lg:mx-0 lg:max-w-sm">
            <Image
              src={showcaseImage}
              alt="Luxury residential property"
              fill
              className="object-contain object-center lg:object-left"
              sizes="(max-width: 640px) 280px, 384px"
            />
          </div>

          <div className="relative w-full max-w-2xl lg:max-w-none">
            <p className="mb-4 flex items-center gap-1.5 text-sm font-medium text-foreground sm:mb-5">
              Rental Living
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
            </p>

            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Your Next Home,
              <br />
              Curated with Care
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-[15px] sm:leading-7">
              From inner-city apartments to family residences, every listing is vetted for quality,
              location, and liveability. S&amp;R helps tenants find the right fit and owners secure
              reliable returns through professional leasing and management.
            </p>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 sm:mt-10 sm:max-w-2xl sm:gap-4 lg:max-w-none">
              {galleryImages.map((image) => (
                <div
                  key={image.alt}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-3xl"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 28vw, 160px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
