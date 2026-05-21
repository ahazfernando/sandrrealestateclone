import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { SocialSidebar } from "@/components/social-sidebar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic", "normal"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "S & R Estate Agents | Discover Your Ideal Property",
    template: "%s | S & R Estate Agents",
  },
  description:
    "S & R Estate Agents, a luxury real estate brokerage. Discover exceptional properties and trusted agents across Australia.",
  openGraph: {
    title: "S & R Estate Agents | Discover Your Ideal Property",
    description:
      "S & R Estate Agents, a luxury real estate brokerage. Discover exceptional properties and trusted agents across Australia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <SocialSidebar />
      </body>
    </html>
  );
}
