"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, isSameDay, isToday } from "date-fns";

import { buildMonthGrid, getBookedDaysInMonth } from "@/lib/admin-schedule";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

type CalendarCardProps = {
  viewMonth: Date;
  selectedDate: Date;
  onViewMonthChange: (month: Date) => void;
  onSelectDate: (date: Date) => void;
};

export const CalendarCard = ({
  viewMonth,
  selectedDate,
  onViewMonthChange,
  onSelectDate,
}: CalendarCardProps) => {
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const cells = buildMonthGrid(year, month);
  const bookedDays = getBookedDaysInMonth(year, month);

  const goToPrevMonth = () => {
    onViewMonthChange(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    onViewMonthChange(new Date(year, month + 1, 1));
  };

  const handleSelectDay = (day: number) => {
    onSelectDate(new Date(year, month, day));
  };

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold">{format(viewMonth, "MMMM yyyy")}</h3>
          <p className="text-xs text-muted-foreground">Inspections &amp; appraisals</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goToPrevMonth}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={goToNextMonth}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted"
            aria-label="Next month"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] text-muted-foreground">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;

          const cellDate = new Date(year, month, day);
          const isBooked = bookedDays.has(day);
          const isSel = isSameDay(cellDate, selectedDate);
          const isTodayDate = isToday(cellDate);

          return (
            <button
              key={`${year}-${month}-${day}`}
              type="button"
              onClick={() => handleSelectDay(day)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-lg font-medium transition-all",
                isSel
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : isBooked
                    ? "bg-accent text-primary hover:bg-primary hover:text-primary-foreground"
                    : "text-foreground hover:bg-muted",
                isTodayDate && !isSel && "ring-1 ring-primary/40",
              )}
              aria-label={format(cellDate, "EEEE, d MMMM yyyy")}
              aria-pressed={isSel}
            >
              {day}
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
