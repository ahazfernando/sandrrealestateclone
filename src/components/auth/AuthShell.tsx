import Image from "next/image";
import type { ReactNode } from "react";

import authBackground from "@/home/generate_me_this_image_2K_202605222145.jpeg";

const TESTIMONIAL = {
  quote:
    "S & R Estate Agents has transformed how we manage our property portfolio. Their attention to detail and professional service is unmatched.",
  name: "Sarah Jenkins",
  role: "Property Manager, Urban Living",
} as const;

type AuthShellProps = {
  children: ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={authBackground}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div aria-hidden className="absolute inset-0 bg-black/25" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-end px-6 pb-10 pt-24 sm:px-10 sm:pb-14 lg:max-w-[58%] lg:px-14 lg:pb-16 lg:pt-0">
          <blockquote className="max-w-xl text-white">
            <span
              aria-hidden
              className="font-serif text-5xl leading-none text-white/95 sm:text-6xl"
            >
              &ldquo;
            </span>
            <p className="mt-2 text-base font-normal leading-relaxed text-white/95 sm:text-lg sm:leading-8">
              {TESTIMONIAL.quote}
            </p>
            <footer className="mt-6">
              <cite className="not-italic">
                <span className="block text-sm font-semibold text-white sm:text-base">
                  {TESTIMONIAL.name}
                </span>
                <span className="mt-0.5 block text-sm font-normal text-white/80">
                  {TESTIMONIAL.role}
                </span>
              </cite>
            </footer>
          </blockquote>
        </div>

        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:justify-end lg:px-10 lg:py-12 xl:pr-14">
          {children}
        </div>
      </div>
    </div>
  );
}
