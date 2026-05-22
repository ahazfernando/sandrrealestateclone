"use client";

import { format, isToday } from "date-fns";
import { Check, MoreHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { getEventsForDate, type ScheduleEvent } from "@/lib/admin-schedule";

const tone: Record<ScheduleEvent["status"], string> = {
  Ready: "bg-success/15 text-success",
  "On time": "bg-success/15 text-success",
  Pending: "bg-warning/15 text-warning",
  Delayed: "bg-primary/15 text-primary",
};

type UpcomingPickupsProps = {
  selectedDate: Date;
};

export const UpcomingPickups = ({ selectedDate }: UpcomingPickupsProps) => {
  const events = useMemo(() => getEventsForDate(selectedDate), [selectedDate]);
  const [done, setDone] = useState<Set<string>>(new Set());

  const heading = isToday(selectedDate) ? "Today's Schedule" : format(selectedDate, "EEEE, d MMM");

  const toggleDone = (id: string) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold">{heading}</h3>
          <p className="text-xs text-muted-foreground">
            {events.length > 0
              ? `${events.length} event${events.length === 1 ? "" : "s"} scheduled`
              : "No events on this day"}
          </p>
        </div>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted"
          aria-label="More schedule options"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {events.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
          Nothing scheduled for {format(selectedDate, "d MMMM yyyy")}. Select another date on the
          calendar.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {events.map((it) => {
            const isDone = done.has(it.id);
            return (
              <li
                key={it.id}
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted/50"
              >
                <button
                  type="button"
                  onClick={() => toggleDone(it.id)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                    isDone ? "border-primary bg-primary" : "border-border hover:border-primary"
                  }`}
                  aria-label={isDone ? "Mark as incomplete" : "Mark as complete"}
                >
                  {isDone && <Check className="h-3 w-3 text-primary-foreground" />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">{it.time}</span>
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
      )}
    </div>
  );
};
