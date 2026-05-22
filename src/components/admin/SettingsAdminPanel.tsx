"use client";

import { useState } from "react";
import { Bell, Mail, Shield, User } from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { getFullName } from "@/lib/users";

export function SettingsAdminPanel() {
  const { user, profile, isAdmin } = useAuth();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [newLeadAlerts, setNewLeadAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
            <User className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Your account</h2>
            <p className="text-sm text-muted-foreground">Signed-in administrator</p>
          </div>
        </div>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-border pb-3">
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium">{getFullName(profile, user)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border pb-3">
            <dt className="text-muted-foreground">Email</dt>
            <dd className="font-medium">{profile?.email ?? user?.email}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border pb-3">
            <dt className="text-muted-foreground">Role</dt>
            <dd className="font-medium capitalize">{profile?.role ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Status</dt>
            <dd className="font-medium capitalize">{profile?.status ?? "—"}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
            <Bell className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Notifications</h2>
            <p className="text-sm text-muted-foreground">
              Preferences stored locally until notification service is connected
            </p>
          </div>
        </div>
        <div className="mt-6 divide-y divide-border">
          {[
            {
              label: "Email alerts",
              description: "Receive email when a new form is submitted",
              checked: emailAlerts,
              onChange: setEmailAlerts,
            },
            {
              label: "New lead badge",
              description: "Highlight new inquiries in the sidebar",
              checked: newLeadAlerts,
              onChange: setNewLeadAlerts,
            },
            {
              label: "Weekly digest",
              description: "Summary of leads and appraisals every Monday",
              checked: weeklyDigest,
              onChange: setWeeklyDigest,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
              <Switch checked={item.checked} onCheckedChange={item.onChange} />
            </div>
          ))}
        </div>
      </section>

      {isAdmin ? (
        <section className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
              <Shield className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-lg font-bold">Admin access</h2>
              <p className="text-sm text-muted-foreground">
                Manage team approvals in User Management
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            New sign-ups require approval before they can access this portal. Configure bootstrap
            admin emails in{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_BOOTSTRAP_ADMIN_EMAILS
            </code>{" "}
            inside <code className="rounded bg-muted px-1.5 py-0.5 text-xs">.env.local</code>.
          </p>
          <a
            href="/admin/users"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <Mail className="h-4 w-4" />
            Open User Management
          </a>
        </section>
      ) : null}
    </div>
  );
}
