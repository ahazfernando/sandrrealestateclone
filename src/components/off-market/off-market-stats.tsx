import { Eye, Lock, Shield, Users } from "lucide-react";

const stats = [
  { icon: Lock, value: "100%", label: "Discreet campaigns" },
  { icon: Users, value: "2,400+", label: "Registered buyers" },
  { icon: Eye, value: "24H", label: "Avg. briefing turnaround" },
  { icon: Shield, value: "10+", label: "Years off-market expertise" },
] as const;

export function OffMarketStats() {
  return (
    <section className="border-b border-border bg-[#070A0D] text-white">
      <div className="mx-auto grid w-full max-w-[100rem] grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-3 bg-[#070A0D] px-6 py-10 text-center sm:py-12"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <Icon className="h-5 w-5 text-white/90" strokeWidth={1.5} />
            </div>
            <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{value}</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/55">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
