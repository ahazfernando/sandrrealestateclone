// import skyscraper from "@/assets/skyscraper.jpg";
import agent1 from "@/assets/agent-1.jpg";
import { AgentsSection } from "@/components/agents-section";
import easy1 from "@/assets/easy-1.jpg";
import easy2 from "@/assets/easy-2.jpg";
import easy3 from "@/assets/easy-3.jpg";
import { HomeExplorePropertiesSection } from "@/components/home-explore-properties-section";
import { HomeOffMarketSection } from "@/components/home-off-market-section";
import { HomeHero } from "@/components/home-hero";
import { HomeDiscoverSection } from "@/components/home-discover-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { KeyFeaturesSection } from "@/components/key-features-section";
// import { TestimonialsSection } from "@/components/testimonials-section";
import { WhyChooseSection } from "@/components/why-choose-section";
import { getExploreTabProperties } from "@/lib/home-explore-listings";
import {
  MapPin,
  MessageSquare,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function imageSrc(img: string | { src: string }) {
  return typeof img === "string" ? img : img.src;
}

export default async function Home() {
  const exploreListings = await getExploreTabProperties();

  return (
    <main className="min-h-screen bg-white text-foreground">
      <HomeHero />
      <HomeDiscoverSection />
      <WhyChooseSection />
      <KeyFeaturesSection />
      {/* <TestimonialsSection /> */}
      <HowItWorks />
      <HomeExplorePropertiesSection listings={exploreListings} />
      <HomeOffMarketSection />
      {/* <Brokerage /> */}
      <AgentsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}

// Previous home Hero section replaced by <HomeHero /> (see src/components/home-hero.tsx)

function HowItWorks() {
  const steps = [
    {
      img: easy1,
      title: "Search and Select Your Room with your requirements.",
      overlay: (
        <div className="absolute bottom-4 left-4 bg-card rounded-full px-3 py-1.5 text-xs flex items-center gap-1.5 shadow">
          <MapPin className="w-3 h-3" /> Address or ZIP code
        </div>
      ),
    },
    {
      img: easy2,
      title: "Enter Details and Confirm your check in Availability.",
      overlay: (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card rounded-xl p-3 shadow-lg text-[10px] w-48">
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium flex items-center gap-1">
              <Calendar className="w-3 h-3" /> June 2021
            </div>
            <div className="flex gap-1">
              <ChevronLeft className="w-3 h-3" />
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-muted-foreground">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i}>{d}</div>
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={
                  i === 6
                    ? "bg-primary text-primary-foreground rounded-full w-4 h-4 mx-auto flex items-center justify-center"
                    : ""
                }
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between border-t pt-2">
            <span>Time</span>
            <span className="font-medium">09:41 AM</span>
          </div>
        </div>
      ),
    },
    {
      img: easy3,
      title: "Complete Payment and Receive your Confirmation.",
      overlay: (
        <div className="absolute bottom-4 right-4 bg-card rounded-xl p-3 shadow-lg text-[10px] w-44">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Messages</span>
            <MessageSquare className="w-3 h-3" />
          </div>
          <div className="flex items-center gap-2">
            <img
              src={imageSrc(agent1)}
              className="w-6 h-6 rounded-full object-cover"
              alt=""
              loading="lazy"
            />
            <div>
              <div className="font-medium">Alen Koper</div>
              <div className="text-muted-foreground">Successfully booking…</div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  return (
    <section className="px-4 mt-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl mb-10">Everything Should be This Easy</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={i}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-card">
                <img
                  src={imageSrc(s.img)}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {s.overlay}
              </div>
              <p className="mt-4 text-sm">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* function Brokerage() {
  return (
    <section id="about" className="scroll-mt-28 px-4 mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-8">
              The Global,
              <br />
              Boutique Real
              <br />
              Estate Brokerage
            </h2>
            <div className="rounded-2xl overflow-hidden aspect-[16/10]">
              <img
                src={imageSrc(skyscraper)}
                alt="Skyscraper"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { n: "115k+", l: "Properties" },
                { n: "80k+", l: "Countries" },
                { n: "48k+", l: "Offices" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-2xl mb-3">
                Connecting Luxury Properties with Discerning Buyers Worldwide
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                At our core, we're more than just a real estate brokerage, we're a trusted partner
                in helping you find your ideal property, whether it's a luxury home, an investment
                opportunity, or your next chapter.
              </p>
              <button className="bg-primary text-primary-foreground rounded-full px-5 py-2.5 text-sm">
                Choose Your Property
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} */
