"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const booked = [3, 8, 11, 15, 19, 22, 27];
const today = 14;

export const CalendarCard = () => {
  const [selected, setSelected] = useState(today);
  const startOffset = 5;
  const totalDays = 31;
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold">May 2026</h3>
          <p className="text-xs text-muted-foreground">Inspections &amp; appraisals</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] text-muted-foreground">
        {days.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const isBooked = booked.includes(d);
          const isSel = d === selected;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(d)}
              className={`relative flex aspect-square items-center justify-center rounded-lg font-medium transition-all ${
                isSel
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : isBooked
                    ? "bg-accent text-primary hover:bg-primary hover:text-primary-foreground"
                    : "text-foreground hover:bg-muted"
              }`}
            >
              {d}
              {isBooked && !isSel && (
                <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
