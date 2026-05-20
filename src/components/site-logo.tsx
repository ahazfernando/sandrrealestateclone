import Image from "next/image";
import Link from "next/link";

import logo from "@/logo/RealEstateLogo.png";

type SiteLogoProps = {
  className?: string;
  height?: number;
};

export function SiteLogo({ className, height = 36 }: SiteLogoProps) {
  return (
    <Link href="/" className={className}>
      <Image
        src={logo}
        alt="Opulent"
        width={Math.round(height * 3.2)}
        height={height}
        className="h-auto w-auto"
        style={{ height, width: "auto" }}
        priority
      />
    </Link>
  );
}
