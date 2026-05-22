"use client";

import { useState } from "react";

import { CalendarCard } from "@/components/dashboard/CalendarCard";
import { UpcomingPickups } from "@/components/dashboard/UpcomingPickups";

export function AdminCalendarPanel() {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(today);

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  return (
    <>
      <CalendarCard
        viewMonth={viewMonth}
        selectedDate={selectedDate}
        onViewMonthChange={setViewMonth}
        onSelectDate={handleSelectDate}
      />
      <UpcomingPickups selectedDate={selectedDate} />
    </>
  );
}
