"use client";

import { CalendarCard } from "@/components/dashboard/CalendarCard";
import { InquiriesTable } from "@/components/dashboard/InquiriesTable";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { ServiceAgreements } from "@/components/dashboard/ServiceAgreements";
import { StatCards } from "@/components/dashboard/StatCards";
import { UpcomingPickups } from "@/components/dashboard/UpcomingPickups";
import { VehicleAvailability } from "@/components/dashboard/VehicleAvailability";

export default function AdminDashboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Hello, Admin! <span className="inline-block animate-pulse">👋</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground md:text-base">
          S&amp;R Estate Agents — leads, appraisals &amp; listings across Australia
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:gap-6 xl:grid-cols-3">
        <div className="space-y-5 md:space-y-6 xl:col-span-2">
          <StatCards />
          <PerformanceChart />
          <InquiriesTable />
          <ServiceAgreements />
        </div>

        <div className="space-y-5 md:space-y-6">
          <CalendarCard />
          <UpcomingPickups />
          <VehicleAvailability />
        </div>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} S&amp;R Estate Agents · Admin Portal</div>
        <div>Residential · Commercial · Rental · Property Management</div>
      </footer>
    </>
  );
}
