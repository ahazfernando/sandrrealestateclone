import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { ScrollToHeroButton } from "@/components/scroll-to-hero-button";
import { SocialSidebar } from "@/components/social-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          storageKey="sr-admin-theme"
        >
          {children}
          <SocialSidebar />
          <ScrollToHeroButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
