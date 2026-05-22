"use client";

import { Check, MoreHorizontal } from "lucide-react";
import { useState } from "react";

const items = [
  {
    time: "09:00 AM",
    date: "Wed, 14 May",
    type: "Open Home",
    customer: "Hampton Residence",
    detail: "4 bed · 2 bath · Bayside",
    location: "Melbourne, VIC",
    status: "Ready",
  },
  {
    time: "11:30 AM",
    date: "Wed, 14 May",
    type: "Appraisal",
    customer: "Olivia Bennett",
    detail: "Residential appraisal",
    location: "/request-appraisal",
    status: "On time",
  },
  {
    time: "01:00 PM",
    date: "Wed, 14 May",
    type: "Lease inquiry",
    customer: "Jack Thompson",
    detail: "Lease With Us form",
    location: "/lease-with-us",
    status: "Pending",
  },
  {
    time: "02:45 PM",
    date: "Wed, 14 May",
    type: "Commercial",
    customer: "Charlotte Wilson",
    detail: "Office suite appraisal",
    location: "/commercial/request-appraisal",
    status: "Ready",
  },
  {
    time: "04:30 PM",
    date: "Wed, 14 May",
    type: "Rental",
    customer: "Amelia Roberts",
    detail: "Rental appraisal",
    location: "/rental/request-appraisal",
    status: "Delayed",
  },
];

const tone: Record<string, string> = {
  Ready: "bg-success/15 text-success",
  "On time": "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
  Delayed: "bg-primary/15 text-primary",
};

export const UpcomingPickups = () => {
  const [done, setDone] = useState<number[]>([0]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold">Today&apos;s Schedule</h3>
          <p className="text-xs text-muted-foreground">
            Inspections, appraisals &amp; form follow-ups
          </p>
        </div>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      <ul className="space-y-2.5">
        {items.map((it, i) => {
          const isDone = done.includes(i);
          return (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted/50"
            >
              <button
                type="button"
                onClick={() =>
                  setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
                }
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                  isDone ? "border-primary bg-primary" : "border-border hover:border-primary"
                }`}
              >
                {isDone && <Check className="h-3 w-3 text-primary-foreground" />}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs text-muted-foreground">
                    {it.date} · <span className="font-semibold text-foreground">{it.time}</span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone[it.status]}`}
                  >
                    {it.status}
                  </span>
                </div>
                <div
                  className={`mt-0.5 text-sm font-semibold ${isDone ? "text-muted-foreground line-through" : ""}`}
                >
                  {it.type} · {it.customer}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {it.detail} · {it.location}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
