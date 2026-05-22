"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const data = [
  { m: "Jan", inquiries: 42, appraisals: 28 },
  { m: "Feb", inquiries: 55, appraisals: 34 },
  { m: "Mar", inquiries: 48, appraisals: 30 },
  { m: "Apr", inquiries: 70, appraisals: 45 },
  { m: "May", inquiries: 62, appraisals: 38 },
  { m: "Jun", inquiries: 88, appraisals: 56 },
  { m: "Jul", inquiries: 75, appraisals: 50 },
  { m: "Aug", inquiries: 92, appraisals: 64 },
  { m: "Sep", inquiries: 80, appraisals: 52 },
  { m: "Oct", inquiries: 95, appraisals: 68 },
  { m: "Nov", inquiries: 84, appraisals: 58 },
  { m: "Dec", inquiries: 100, appraisals: 72 },
];

export const PerformanceChart = () => {
  const [hover, setHover] = useState<number | null>(5);
  const max = 110;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Lead &amp; Appraisal Performance</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Inquiries vs completed appraisals · 2026
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
              Inquiries
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-muted-foreground" />
              Appraisals
            </div>
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-xl bg-muted px-3 py-1.5 text-sm font-medium"
          >
            Month <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative h-[260px]">
        <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-muted-foreground">
          {[100, 75, 50, 25, 0].map((v) => (
            <div key={v} className="flex items-center gap-2">
              <span className="w-8">{v}</span>
              <div className="flex-1 border-t border-dashed border-border/70" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex items-end justify-between gap-1 pl-10 md:gap-2">
          {data.map((d, i) => (
            <div
              key={d.m}
              className="group relative flex flex-1 cursor-pointer flex-col items-center gap-1"
              onMouseEnter={() => setHover(i)}
            >
              {hover === i && (
                <div className="animate-fade-in absolute -top-16 z-10 whitespace-nowrap rounded-xl bg-foreground px-3 py-2 text-xs text-background shadow-elevated">
                  <div className="flex gap-3">
                    <div>
                      <div className="text-[10px] opacity-60">Inquiries</div>
                      <div className="font-bold">{d.inquiries * 3}</div>
                    </div>
                    <div>
                      <div className="text-[10px] opacity-60">Appraisals</div>
                      <div className="font-bold">{d.appraisals * 3}</div>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex h-[220px] w-full items-end justify-center gap-0.5 md:gap-1">
                <div
                  className={`w-2 rounded-t-md transition-all md:w-3 ${hover === i ? "bg-primary" : "bg-primary/80 group-hover:bg-primary"}`}
                  style={{ height: `${(d.inquiries / max) * 100}%` }}
                />
                <div
                  className={`w-2 rounded-t-md transition-all md:w-3 ${hover === i ? "bg-muted-foreground" : "bg-muted-foreground/60 group-hover:bg-muted-foreground"}`}
                  style={{ height: `${(d.appraisals / max) * 100}%` }}
                />
              </div>
              <span className="mt-1 text-[10px] text-muted-foreground">{d.m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
