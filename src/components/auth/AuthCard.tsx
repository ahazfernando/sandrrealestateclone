import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import authLogo from "@/home/sandragentsBlackD1.png";

type AuthCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
};

export function AuthCard({
  title,
  description,
  children,
  footerText,
  footerLinkLabel,
  footerHref,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-[420px] rounded-[28px] bg-white px-8 py-10 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.28)] sm:max-w-[440px] sm:px-10 sm:py-11">
      <Link
        href="/"
        className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:ring-offset-2 rounded-sm"
      >
        <Image
          src={authLogo}
          alt="S & R Estate Agents"
          width={200}
          height={72}
          className="h-14 w-auto object-contain object-left sm:h-16"
          priority
        />
      </Link>

      <h1 className="mt-8 text-2xl font-bold tracking-tight text-[#000000] sm:text-[1.65rem]">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#666666]">{description}</p>

      <div className="mt-8">{children}</div>

      <p className="mt-6 text-center text-sm text-[#666666]">
        {footerText}{" "}
        <Link
          href={footerHref}
          className="font-semibold text-[#000000] underline-offset-4 hover:underline"
        >
          {footerLinkLabel}
        </Link>
      </p>
    </div>
  );
}
