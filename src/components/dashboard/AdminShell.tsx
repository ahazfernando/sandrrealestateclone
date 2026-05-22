"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { AdminAuthGuard } from "@/components/dashboard/AdminAuthGuard";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopHeader } from "@/components/dashboard/TopHeader";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AdminAuthGuard>
      <div className="admin-shell flex min-h-screen bg-background">
        <Sidebar collapsed={collapsed} />

        <div className="min-w-0 flex-1 p-3 md:p-4 lg:p-5">
          <div className="animate-fade-in flex min-h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[28px] border border-border/60 bg-card shadow-elevated">
            <TopHeader
              leading={
                <button
                  type="button"
                  onClick={() => setCollapsed((c) => !c)}
                  className="transition-base flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-muted"
                  aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                  aria-expanded={!collapsed}
                  aria-controls="admin-sidebar"
                >
                  {collapsed ? (
                    <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
              }
            />
            <div className="min-h-0 flex-1 overflow-auto p-5 md:p-8">{children}</div>
          </div>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
