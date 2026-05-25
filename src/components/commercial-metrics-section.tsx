import Image from "next/image";
import type { StaticImageData } from "next/image";

import skylineBg from "@/home/Give_the_image_again_2K_202605182232.jpeg";

type CommercialMetricsSectionProps = {
  backgroundImage?: StaticImageData;
  backgroundAlt?: string;
};

export function CommercialMetricsSection({
  backgroundImage = skylineBg,
  backgroundAlt = "Melbourne city skyline at dusk",
}: CommercialMetricsSectionProps = {}) {
  return (
    <section className="relative min-h-[min(85vh,720px)] w-full overflow-hidden">
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        className="object-cover object-center"
        sizes="100vw"
        priority={false}
      />
    </section>
  );
}
