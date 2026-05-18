import { createFileRoute } from "@tanstack/react-router";
import heroHouse from "@/assets/hero-house.jpg";
import houseSunset from "@/assets/house-sunset.jpg";
import houseCoastal from "@/assets/house-coastal.jpg";
import houseModern from "@/assets/house-modern.jpg";
import houseCliffside from "@/assets/house-cliffside.jpg";
import houseSunrise from "@/assets/house-sunrise.jpg";
import houseArchitectural from "@/assets/house-architectural.jpg";
import skyscraper from "@/assets/skyscraper.jpg";
import agentMain from "@/assets/agent-main.jpg";
import agent1 from "@/assets/agent-1.jpg";
import projectDusk from "@/assets/project-dusk.jpg";
import projectSunset from "@/assets/project-sunset.jpg";
import projectTropical from "@/assets/project-tropical.jpg";
import easy1 from "@/assets/easy-1.jpg";
import easy2 from "@/assets/easy-2.jpg";
import easy3 from "@/assets/easy-3.jpg";
import {
  ChevronDown, Search, User, MapPin, Plus, Star, Bed, Bath, Maximize,
  MessageSquare, Calendar, ChevronLeft, ChevronRight, Sparkles
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Opulent — Reserve Your Ideal Holiday" },
      { name: "description", content: "Luxury real estate brokerage. Discover exceptional properties and trusted agents worldwide." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <HowItWorks />
      <ExploreProperties />
      <Brokerage />
      <Agents />
      <RecentProjects />
      <Newsletter />
      <Footer />
    </main>
  );
}

const Pill = ({ children, active = false }: { children: React.ReactNode; active?: boolean }) => (
  <button
    className={`px-5 py-2 rounded-full text-sm whitespace-nowrap transition ${
      active ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-muted"
    }`}
  >
    {children}
  </button>
);

function Hero() {
  return (
    <section className="px-4 pt-4">
      <div className="mx-auto max-w-7xl bg-card rounded-3xl p-6 md:p-10 grid md:grid-cols-2 gap-8">
        {/* Left */}
        <div className="flex flex-col">
          <nav className="flex items-center justify-between mb-12">
            <div className="font-display text-3xl">Opulent</div>
            <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
              <a className="text-foreground" href="#">Home</a>
              <a href="#">View</a>
              <a href="#">More</a>
            </div>
          </nav>

          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-5">
            Reserve Your<br />Ideal Holiday
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs mb-6">
            Discover handpicked residences in the world's most coveted destinations — curated for discerning travelers.
          </p>
          <div>
            <button className="bg-primary text-primary-foreground rounded-full px-6 py-2.5 text-sm hover:opacity-90">
              Let's Try
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { n: "125k", l: "Casual Rentals" },
              { n: "80k+", l: "Happy Customers" },
              { n: "120k+", l: "Properties" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-8">
            <div className="relative rounded-2xl overflow-hidden border border-border h-56">
              <img src={houseSunset} alt="Featured property" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute top-3 left-3 bg-card/95 backdrop-blur px-3 py-1.5 rounded-full text-xs flex items-center gap-2">
                <MapPin className="w-3 h-3" /> 8502 Preston Rd. Inglewood, Maine 98380
              </div>
              <button className="absolute bottom-3 left-3 bg-card/95 backdrop-blur px-3 py-1 rounded-full text-xs">Popular</button>
              <button className="absolute bottom-3 right-3 bg-card text-foreground w-8 h-8 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="relative rounded-2xl overflow-hidden min-h-[560px]">
          <img src={heroHouse} alt="Modern luxury home" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button className="bg-card px-4 py-2 rounded-full text-xs">Contact Us</button>
            <button className="bg-card w-9 h-9 rounded-full flex items-center justify-center">
              <User className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-card rounded-xl p-2 flex items-center gap-3 shadow-lg w-56">
            <img src={houseModern} alt="" className="w-12 h-12 rounded-lg object-cover" loading="lazy" />
            <div className="text-[10px] leading-tight">
              <div className="font-medium">2464 Royal Ln. Mesa</div>
              <div className="text-muted-foreground">New Jersey 45</div>
            </div>
          </div>

          <div className="absolute bottom-24 left-4 right-4 text-primary-foreground text-xs max-w-md">
            Enjoy curated residences that improve with every stay — handpicked architecture, immersive landscapes, and effortless living.
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
            <button className="flex-1 bg-card rounded-full px-4 py-2.5 text-xs flex items-center justify-between">
              Select Type <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex-1 bg-card rounded-full px-4 py-2.5 text-xs flex items-center justify-between">
              Location <ChevronDown className="w-3 h-3" />
            </button>
            <button className="bg-primary text-primary-foreground rounded-full px-6 py-2.5 text-xs flex items-center gap-1.5">
              <Search className="w-3 h-3" /> Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { img: easy1, title: "Search and Select Your Room with your requirements.", overlay: (
      <div className="absolute bottom-4 left-4 bg-card rounded-full px-3 py-1.5 text-xs flex items-center gap-1.5 shadow">
        <MapPin className="w-3 h-3" /> Address or ZIP code
      </div>
    )},
    { img: easy2, title: "Enter Details and Confirm your check in Availability.", overlay: (
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card rounded-xl p-3 shadow-lg text-[10px] w-48">
        <div className="flex items-center justify-between mb-2">
          <div className="font-medium flex items-center gap-1"><Calendar className="w-3 h-3"/> June 2021</div>
          <div className="flex gap-1"><ChevronLeft className="w-3 h-3"/><ChevronRight className="w-3 h-3"/></div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-muted-foreground">
          {["S","M","T","W","T","F","S"].map((d,i)=>(<div key={i}>{d}</div>))}
          {Array.from({length:14}).map((_,i)=>(
            <div key={i} className={i===6?"bg-primary text-primary-foreground rounded-full w-4 h-4 mx-auto flex items-center justify-center":""}>{i+1}</div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between border-t pt-2">
          <span>Time</span><span className="font-medium">09:41 AM</span>
        </div>
      </div>
    )},
    { img: easy3, title: "Complete Payment and Receive your Confirmation.", overlay: (
      <div className="absolute bottom-4 right-4 bg-card rounded-xl p-3 shadow-lg text-[10px] w-44">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium">Messages</span>
          <MessageSquare className="w-3 h-3" />
        </div>
        <div className="flex items-center gap-2">
          <img src={agent1} className="w-6 h-6 rounded-full object-cover" alt="" loading="lazy"/>
          <div>
            <div className="font-medium">Alen Koper</div>
            <div className="text-muted-foreground">Successfully booking…</div>
          </div>
        </div>
      </div>
    )},
  ];
  return (
    <section className="px-4 mt-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl mb-10">Everything Should be This Easy</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={i}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-card">
                <img src={s.img} alt="" className="w-full h-full object-cover" loading="lazy"/>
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

const properties = [
  { img: houseModern, title: "Modern Luxury House with Pool", price: "$2,400" },
  { img: houseArchitectural, title: "Modern Luxurious House", price: "$2,400" },
  { img: houseCliffside, title: "Luxurious Modern Cliffside House", price: "$2,400" },
  { img: houseSunrise, title: "Luxurious House at Sunrise/Sunset", price: "$2,400" },
  { img: projectTropical, title: "Modern Luxury House with Pool", price: "$2,400" },
  { img: houseCoastal, title: "Modern Architectural House", price: "$2,400" },
];

function ExploreProperties() {
  const types = ["All Type", "Industrial House", "Apartment", "Apartment", "Villa", "Duplex", "Warehouse", "Resort"];
  return (
    <section className="px-4 mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-4xl md:text-5xl">Explore Our Latest property</h2>
          <a href="#" className="text-sm underline underline-offset-4">See all</a>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8">
          {types.map((t, i) => <Pill key={i} active={i===0}>{t}</Pill>)}
          <button className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {properties.map((p, i) => (
            <PropertyCard key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PropertyCard({ img, title, price }: { img: string; title: string; price: string }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="relative aspect-[4/3]">
        <img src={img} alt={title} className="w-full h-full object-cover" loading="lazy"/>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="text-lg font-medium">{price}</span>
            <span className="text-xs text-muted-foreground">/month</span>
          </div>
          <button className="border border-border rounded-full px-4 py-1 text-xs hover:bg-muted">View</button>
        </div>
        <h3 className="font-medium mb-1">{title}</h3>
        <p className="text-xs text-muted-foreground mb-4">2715 Ash Dr. San Jose, South Dakota 83475</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-3">
          <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5"/> 3 Beds</span>
          <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5"/> 2 Bathrooms</span>
          <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5"/> 6 ㎡</span>
        </div>
      </div>
    </div>
  );
}

function Brokerage() {
  return (
    <section className="px-4 mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-8">The Global,<br/>Boutique Real<br/>Estate Brokerage</h2>
            <div className="rounded-2xl overflow-hidden aspect-[16/10]">
              <img src={skyscraper} alt="Skyscraper" className="w-full h-full object-cover" loading="lazy"/>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[{n:"115k+",l:"Properties"},{n:"80k+",l:"Countries"},{n:"48k+",l:"Offices"}].map((s)=>(
                <div key={s.l}>
                  <div className="font-display text-3xl">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-2xl mb-3">Connecting Luxury Properties with Discerning Buyers Worldwide</h3>
              <p className="text-sm text-muted-foreground mb-6">
                At our core, we're more than just a real estate brokerage — we're a trusted partner in helping you find your ideal property, whether it's a luxury home, an investment opportunity, or your next chapter.
              </p>
              <button className="bg-primary text-primary-foreground rounded-full px-5 py-2.5 text-sm">Choose Your Property</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Agents() {
  return (
    <section className="px-4 mt-24">
      <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-8">
        <div className="bg-card rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-background rounded-full px-3 py-1 text-xs flex items-center gap-1">
            <Sparkles className="w-3 h-3"/> Our agent
          </div>
          <Sparkles className="w-5 h-5 mb-4"/>
          <h3 className="font-display text-2xl mb-3 max-w-xs">Your Gateway to Exceptional Properties Around the World</h3>
          <p className="text-xs text-muted-foreground max-w-sm mb-6">
            Discover a different kind of real estate journey, where exceptional properties meet unmatched service.
          </p>
          <div className="relative">
            <img src={agentMain} alt="Lead agent" className="w-full h-72 object-contain object-bottom" loading="lazy"/>
            <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur rounded-xl p-3 text-xs">
              <div className="font-medium">Alen Cuber</div>
              <div className="text-muted-foreground text-[10px] mb-2">Agents</div>
              <button className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-[10px]">Contact Me</button>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-start justify-between mb-6">
            <h2 className="font-display text-4xl md:text-5xl">Contact With<br/>Our Top Agents</h2>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center"><ChevronLeft className="w-4 h-4"/></button>
              <button className="w-9 h-9 rounded-full border border-border flex items-center justify-center"><ChevronRight className="w-4 h-4"/></button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-8 max-w-md">
            Our expert real estate agents are here to guide you every step of the way.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["Alex Burden","Alex Burden","Alex Burden","Alex Burden"].map((n,i)=>(
              <div key={i} className="bg-card rounded-2xl p-3 border border-border">
                <div className="aspect-square rounded-xl overflow-hidden mb-3">
                  <img src={agent1} alt={n} className="w-full h-full object-cover" loading="lazy"/>
                </div>
                <div className="text-xs font-medium">{n}</div>
                <div className="text-[10px] text-muted-foreground">Agents</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RecentProjects() {
  const items = [
    { img: projectDusk, title: "Modern Luxury House at Dusk" },
    { img: projectSunset, title: "Modern Luxury Home at Sunset" },
    { img: projectTropical, title: "Contemporary House" },
  ];
  return (
    <section className="px-4 mt-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl mb-10">Our Recent Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((p,i)=>(
            <div key={i} className="bg-card rounded-2xl overflow-hidden border border-border">
              <div className="aspect-[4/3]">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" loading="lazy"/>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{p.title}</h3>
                  <span className="flex items-center gap-1 text-xs"><Star className="w-3 h-3 fill-current"/> 4.6</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">4 Bedrooms, 3 Bathrooms, Pool, Large Kitchen and Spa Facilities</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-base font-medium">$149</span>
                    <span className="text-xs text-muted-foreground">/night</span>
                  </div>
                  <button className="border border-border rounded-full px-4 py-1.5 text-xs">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="px-4 mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl p-12 text-center" style={{ background: "oklch(0.88 0.06 230)" }}>
          <h2 className="font-display italic text-4xl md:text-5xl mb-3">Latest Newsletter</h2>
          <p className="text-sm text-foreground/70 mb-6 max-w-md mx-auto">
            Welcome to this month's edition of our newsletter. We're excited to bring you the latest updates, exclusive offers, and inspiring stories from our community.
          </p>
          <div className="flex items-center justify-center max-w-md mx-auto bg-card rounded-full p-1.5">
            <input placeholder="Enter Your Email" className="flex-1 bg-transparent px-4 py-2 text-sm outline-none" />
            <button className="bg-primary text-primary-foreground rounded-full px-5 py-2 text-sm">Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 mt-20 pb-10">
      <div className="mx-auto max-w-7xl border-t border-border pt-10 grid md:grid-cols-4 gap-8">
        <div>
          <div className="font-display text-3xl mb-3">Opulent</div>
          <p className="text-xs text-muted-foreground">We have homes that suit your style and what's special in each.</p>
          <div className="flex gap-2 mt-4 text-xs text-muted-foreground">
            <span>VISA</span><span>MC</span><span>PayPal</span><span>Pay</span><span>GPay</span>
          </div>
        </div>
        {[
          { h: "Company", l: ["Home","Services","Tours","Privacy"] },
          { h: "Useful Links", l: ["Sell Property","Rent Property","Buy Property","News & Updates"] },
          { h: "Social Media Links", l: ["Facebook","Twitter","Instagram"] },
        ].map((c)=>(
          <div key={c.h}>
            <h4 className="font-medium mb-4 text-sm">{c.h}</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {c.l.map((i)=>(<li key={i}>{i}</li>))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center mt-10">Measure © 2010-2025. All Rights Reserved.</p>
    </footer>
  );
}
}
