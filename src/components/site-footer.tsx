import Image from "next/image";
import Link from "next/link";

import footerLogo from "@/logo/S&REstateAgentsLogoD1V1.png";

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Commercial", href: "/commercial" },
  { label: "For Sale", href: "/#properties" },
  { label: "About Us", href: "/about" },
  { label: "Articles", href: "/#blogs" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const legalLinks = ["Terms of Use", "Privacy Policy", "Disclaimer"] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#070A0D] text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src={footerLogo}
                alt="S&R Estate Agents"
                width={280}
                height={80}
                className="h-auto w-48 object-contain sm:w-56"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
              We have homes that suit your style and what&apos;s special in each community we serve.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/55">
              <span>VISA</span>
              <span>MC</span>
              <span>PayPal</span>
              <span>Pay</span>
              <span>GPay</span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
              Address
            </p>
            <p className="text-sm leading-relaxed text-white/75">
              888 Nepean Hwy,
              <br />
              Hampton East, VIC 3188
            </p>
            <p className="mt-5 mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
              Phone
            </p>
            <a
              href="tel:+61395559991"
              className="text-sm text-white/75 transition hover:text-white"
            >
              03 9555 9991
            </a>
            <p className="mt-5 mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
              Email
            </p>
            <a
              href="mailto:enquiries@sandrealestate.com.au"
              className="text-sm text-white/75 transition hover:text-white"
            >
              enquiries@sandrealestate.com.au
            </a>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-medium uppercase tracking-wider text-white">Site</h4>
            <ul className="space-y-3 text-sm text-white/65">
              {siteLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-medium uppercase tracking-wider text-white">Legal</h4>
            <ul className="space-y-3 text-sm text-white/65">
              {legalLinks.map((item) => (
                <li key={item}>
                  <Link href="/" className="transition hover:text-white">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-8 sm:px-8 lg:px-12">
        <p className="text-center text-xs text-white/50 sm:text-sm">
          Copyright © {new Date().getFullYear()} S&R Estate Agents. All rights reserved. Powered by{" "}
          <Link
            href="https://www.wewillaustralia.com.au/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            We Will Australia
          </Link>
        </p>
      </div>
    </footer>
  );
}
