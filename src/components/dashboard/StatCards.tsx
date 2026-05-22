import { MessageSquare, Home, Building2, TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  { label: "Form Inquiries", value: "284", change: "+18.2%", up: true, icon: MessageSquare },
  { label: "Active Listings", value: "86", change: "+12.4%", up: true, icon: Home },
  {
    label: "Appraisal Requests",
    value: "42",
    change: "+6.1%",
    up: true,
    icon: Building2,
    highlight: true,
  },
];

export const StatCards = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 md:gap-5">
    {stats.map((s) => (
      <div
        key={s.label}
        className={`rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${
          s.highlight
            ? "border-transparent bg-gradient-primary text-primary-foreground shadow-glow"
            : "border-border/80 bg-card shadow-card hover:shadow-elevated"
        }`}
      >
        <div className="mb-4 flex items-start justify-between">
          <span
            className={`text-sm font-medium ${s.highlight ? "text-primary-foreground/85" : "text-muted-foreground"}`}
          >
            {s.label}
          </span>
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              s.highlight ? "bg-white/20" : "bg-accent text-primary"
            }`}
          >
            <s.icon className="h-4 w-4" />
          </div>
        </div>
        <div className="text-3xl font-bold tracking-tight">{s.value}</div>
        <div
          className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
            s.highlight ? "text-primary-foreground/90" : s.up ? "text-success" : "text-primary"
          }`}
        >
          {s.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          <span>{s.change}</span>
          <span className={s.highlight ? "text-primary-foreground/75" : "text-muted-foreground"}>
            vs last month
          </span>
        </div>
      </div>
    ))}
  </div>
);
