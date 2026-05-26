// import skyscraper from "@/assets/skyscraper.jpg";
import { AgentsSection } from "@/components/agents-section";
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

export default async function Home() {
  const exploreListings = await getExploreTabProperties();

  return (
    <main className="min-h-screen bg-white text-foreground">
      <HomeHero />
      <HomeDiscoverSection />
      <WhyChooseSection />
      <KeyFeaturesSection />
      {/* <TestimonialsSection /> */}
      {/* <HowItWorks /> */}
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
