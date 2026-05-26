"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import footerLogo from "@/logo/S&REstateAgentsLogoD1V1.png";

const footerLinks = {
  properties: [
    { name: "For Sale", path: "/for-sale" },
    { name: "Sell With Us", path: "/sell-with-us" },
    { name: "Commercial", path: "/commercial" },
    { name: "Rental", path: "/rental" },
    { name: "Request an Appraisal", path: "/request-appraisal" },
    { name: "Sold Properties", path: "/sold" },
    { name: "Off Market", path: "/off-market" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Our Team", path: "/about/team" },
    { name: "Our Services", path: "/about/services" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/#contact" },
  ],
  support: [
    { name: "Contact Us", path: "/#contact" },
    { name: "Book a Consultation", path: "/#contact" },
    { name: "Request Appraisal", path: "/request-appraisal" },
    { name: "Privacy Policy", path: "/" },
    { name: "Terms of Use", path: "/" },
  ],
} as const;

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-6 inline-block">
              <Image
                src={footerLogo}
                alt="S&R Estate Agents"
                width={192}
                height={128}
                className="h-auto w-40 object-contain object-left sm:w-48"
              />
            </Link>
            <p className="mb-6 max-w-sm leading-relaxed text-background/70">
              Discover exceptional residential and commercial properties across Melbourne and
              Victoria, guided by local expertise, transparent advice, and service you can trust.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-all duration-300 hover:bg-background hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif-display mb-6 text-lg capitalize">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.path + link.name}>
                    <Link
                      href={link.path}
                      className="text-sm text-background/70 transition-colors duration-300 hover:text-background"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-background/10 pt-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm text-background/50">Visit Us</p>
                <p className="text-sm">
                  Office 4478, Ground floor,
                  <br />
                  470 St Kilda Road, Melbourne VIC 3004
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm text-background/50">Call Us</p>
                <a
                  href="tel:+61430143660"
                  className="text-sm transition-colors hover:text-background/90"
                >
                  0430 143 660
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm text-background/50">Email Us</p>
                <a
                  href="mailto:info@sandrestateagents.com.au"
                  className="text-sm transition-colors hover:text-background/90"
                >
                  info@sandrestateagents.com.au
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} S&amp;R Estate Agents. All rights reserved. Powered by{" "}
            <a
              href="https://www.wewillaustralia.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-background"
            >
              We Will Australia
            </a>
          </p>
          <div className="flex space-x-6 text-sm text-background/50">
            <Link href="/" className="transition-colors hover:text-background">
              Privacy Policy
            </Link>
            <Link href="/" className="transition-colors hover:text-background">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
