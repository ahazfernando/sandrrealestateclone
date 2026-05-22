"use client";

import { AdminCalendarPanel } from "@/components/dashboard/AdminCalendarPanel";
import { useAuth } from "@/hooks/use-auth";
import { getFirstName } from "@/lib/users";
import { InquiriesTable } from "@/components/dashboard/InquiriesTable";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { ServiceAgreements } from "@/components/dashboard/ServiceAgreements";
import { StatCards } from "@/components/dashboard/StatCards";
import { VehicleAvailability } from "@/components/dashboard/VehicleAvailability";

export default function AdminDashboard() {
  const { user, profile } = useAuth();
  const firstName = getFirstName(profile, user);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Hello, {firstName}!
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
          <AdminCalendarPanel />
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
