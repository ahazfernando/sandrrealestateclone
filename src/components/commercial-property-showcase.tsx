import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import illustration from "@/assets/commercialpage/CommercialPropertyIllustrationD1V1C1.png";
import galleryOne from "@/assets/commercialpage/CommercialPropertyIMageD1.jpg";
import galleryTwo from "@/assets/commercialpage/CommercialPropertyIMageD12.jpg";
import galleryThree from "@/assets/commercialpage/CommercialPropertyImageD3.jpg";

const galleryImages = [
  { src: galleryOne, alt: "Commercial office tower exterior" },
  { src: galleryTwo, alt: "Premium retail and mixed-use development" },
  { src: galleryThree, alt: "Modern commercial building with landscaped grounds" },
] as const;

export function CommercialPropertyShowcase() {
  return (
    <section className="relative overflow-x-clip border-t border-border bg-white px-5 py-16 sm:px-8 sm:py-20 lg:overflow-visible lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:min-h-[min(560px,75vh)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-6 xl:gap-10">
          <div className="relative z-10 w-full max-w-2xl lg:max-w-none lg:pr-8">
            <p className="mb-4 flex items-center gap-1.5 text-sm font-medium text-foreground sm:mb-5">
              Commercial Excellence
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
            </p>

            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Your Commercial Asset,
              <br />
              Designed for Lasting Growth
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-[15px] sm:leading-7">
            More than square metres on a lease every brief we take on is shaped around your
            business goals, tenant mix, and long-term returns. S&amp;R partners with owners and
              occupiers to deliver commercial spaces built to perform today and hold value for years
              to come.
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

          <div className="relative aspect-[4/5] min-h-[260px] w-full max-w-md justify-self-center sm:min-h-[300px] sm:max-w-lg lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:max-w-none lg:min-h-0 lg:w-[min(52vw,720px)] lg:justify-self-auto">
            <Image
              src={illustration}
              alt="Commercial property architectural illustration"
              fill
              className="object-contain object-center lg:object-right"
              sizes="(max-width: 1024px) 90vw, 52vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
