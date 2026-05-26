export type ScheduleEvent = {
  id: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  time: string;
  type: string;
  customer: string;
  detail: string;
  location: string;
  status: "Ready" | "On time" | "Pending" | "Delayed";
};

/** Demo schedule — replace with Firestore/API when wired up */
export const adminScheduleEvents: ScheduleEvent[] = [
  {
    id: "1",
    date: "2026-05-11",
    time: "10:00 AM",
    type: "Open Home",
    customer: "Brighton Terrace",
    detail: "3 bed · 2 bath · Bayside",
    location: "Brighton, VIC",
    status: "Ready",
  },
  {
    id: "2",
    date: "2026-05-13",
    time: "02:00 PM",
    type: "Appraisal",
    customer: "Noah Mitchell",
    detail: "Residential appraisal",
    location: "Geelong, VIC",
    status: "On time",
  },
  {
    id: "3",
    date: "2026-05-14",
    time: "09:00 AM",
    type: "Open Home",
    customer: "Hampton Residence",
    detail: "4 bed · 2 bath · Bayside",
    location: "Melbourne, VIC",
    status: "Ready",
  },
  {
    id: "4",
    date: "2026-05-14",
    time: "11:30 AM",
    type: "Appraisal",
    customer: "Olivia Bennett",
    detail: "Residential appraisal",
    location: "Brighton, VIC",
    status: "On time",
  },
  {
    id: "5",
    date: "2026-05-14",
    time: "01:00 PM",
    type: "Lease inquiry",
    customer: "Jack Thompson",
    detail: "Lease With Us form",
    location: "Perth, WA",
    status: "Pending",
  },
  {
    id: "6",
    date: "2026-05-14",
    time: "02:45 PM",
    type: "Commercial",
    customer: "Charlotte Wilson",
    detail: "Office suite appraisal",
    location: "Brisbane, QLD",
    status: "Ready",
  },
  {
    id: "7",
    date: "2026-05-14",
    time: "04:30 PM",
    type: "Rental",
    customer: "Amelia Roberts",
    detail: "Rental appraisal",
    location: "Adelaide, SA",
    status: "Delayed",
  },
  {
    id: "8",
    date: "2026-05-18",
    time: "09:30 AM",
    type: "Inspection",
    customer: "Toorak Residence",
    detail: "Private viewing",
    location: "Toorak, VIC",
    status: "Ready",
  },
  {
    id: "9",
    date: "2026-05-20",
    time: "03:00 PM",
    type: "Appraisal",
    customer: "William Harris",
    detail: "Sell With Us follow-up",
    location: "Perth, WA",
    status: "Pending",
  },
  {
    id: "10",
    date: "2026-05-22",
    time: "11:00 AM",
    type: "Open Home",
    customer: "Hampton East Listing",
    detail: "4 bed · Hampton East",
    location: "Hampton East, VIC",
    status: "Ready",
  },
  {
    id: "11",
    date: "2026-05-27",
    time: "10:30 AM",
    type: "Commercial",
    customer: "CBD Office Suite",
    detail: "Commercial appraisal",
    location: "Melbourne, VIC",
    status: "On time",
  },
  {
    id: "12",
    date: "2026-06-03",
    time: "09:00 AM",
    type: "Appraisal",
    customer: "Gold Coast Beachfront",
    detail: "Off-market appraisal",
    location: "Gold Coast, QLD",
    status: "Ready",
  },
];

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getEventsForDate(date: Date): ScheduleEvent[] {
  const key = toDateKey(date);
  return adminScheduleEvents
    .filter((e) => e.date === key)
    .sort((a, b) => a.time.localeCompare(b.time));
}

export function getBookedDaysInMonth(year: number, month: number): Set<number> {
  const days = new Set<number>();
  const prefix = `${year}-${String(month + 1).padStart(2, "0")}-`;
  for (const event of adminScheduleEvents) {
    if (event.date.startsWith(prefix)) {
      days.add(Number.parseInt(event.date.slice(8), 10));
    }
  }
  return days;
}

export function buildMonthGrid(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay.getDay();
  return [
    ...Array<number | null>(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
}
