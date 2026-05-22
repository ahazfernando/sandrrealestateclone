"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Shield, UserX, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminTableSkeleton } from "@/components/skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  approveUser,
  formatUserStatus,
  rejectUser,
  setUserRole,
  subscribeUsers,
} from "@/lib/users";
import type { AppUserProfile, UserStatus } from "@/types/user";

const STATUS_VARIANT: Record<UserStatus, "default" | "secondary" | "destructive" | "outline"> = {
  pending: "outline",
  approved: "default",
  rejected: "destructive",
};

const TABS: { id: UserStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
];

export function UserManagementPanel() {
  const { user, isAdmin } = useAuth();
  const [users, setUsers] = useState<AppUserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<UserStatus | "all">("pending");
  const [actingId, setActingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeUsers(
      (data) => {
        setUsers(data);
        setLoading(false);
        setError(null);
      },
      () => {
        setError("Could not load users. Check Firestore rules for the users collection.");
        setLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  const filtered = useMemo(() => {
    if (activeTab === "all") return users;
    return users.filter((u) => u.status === activeTab);
  }, [users, activeTab]);

  const pendingCount = users.filter((u) => u.status === "pending").length;

  const handleApprove = async (uid: string) => {
    if (!user) return;
    setActingId(uid);
    try {
      await approveUser(uid, user.uid);
    } catch {
      setError("Failed to approve user.");
    } finally {
      setActingId(null);
    }
  };

  const handleReject = async (uid: string) => {
    if (!user) return;
    if (!window.confirm("Reject this user? They will not be able to access the admin portal.")) {
      return;
    }
    setActingId(uid);
    try {
      await rejectUser(uid, user.uid);
    } catch {
      setError("Failed to reject user.");
    } finally {
      setActingId(null);
    }
  };

  const handleToggleAdmin = async (target: AppUserProfile) => {
    if (!user || target.uid === user.uid) return;
    setActingId(target.uid);
    try {
      await setUserRole(target.uid, target.role === "admin" ? "staff" : "admin", user.uid);
    } catch {
      setError("Failed to update role.");
    } finally {
      setActingId(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Only administrators can manage user approvals.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Skeleton className="h-4 w-48" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-20 rounded-full" />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {pendingCount > 0 ? (
              <span className="font-medium text-foreground">{pendingCount} pending</span>
            ) : (
              "No pending sign-ups"
            )}{" "}
            · Firestore collection{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">users</code>
          </p>
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {tab.label}
                {tab.id === "pending" && pendingCount > 0 ? ` (${pendingCount})` : ""}
              </button>
            ))}
          </div>
        </div>
      )}

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {loading ? (
          <AdminTableSkeleton rows={5} columns={5} />
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">No users in this view.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((appUser) => {
                const isSelf = appUser.uid === user?.uid;
                const busy = actingId === appUser.uid;
                return (
                  <TableRow key={appUser.uid}>
                    <TableCell className="font-medium">
                      {appUser.firstName} {appUser.lastName}
                      {isSelf ? (
                        <span className="ml-2 text-xs text-muted-foreground">(you)</span>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{appUser.email}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[appUser.status]}>
                        {formatUserStatus(appUser.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {appUser.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {appUser.status === "pending" ? (
                          <>
                            <Button
                              type="button"
                              size="sm"
                              disabled={busy}
                              onClick={() => void handleApprove(appUser.uid)}
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="destructive"
                              disabled={busy}
                              onClick={() => void handleReject(appUser.uid)}
                            >
                              <X className="h-3.5 w-3.5" />
                              Reject
                            </Button>
                          </>
                        ) : null}
                        {appUser.status === "approved" && !isSelf ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={busy}
                            onClick={() => void handleToggleAdmin(appUser)}
                          >
                            <Shield className="h-3.5 w-3.5" />
                            {appUser.role === "admin" ? "Make staff" : "Make admin"}
                          </Button>
                        ) : null}
                        {appUser.status === "rejected" ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={busy}
                            onClick={() => void handleApprove(appUser.uid)}
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve
                          </Button>
                        ) : null}
                        {isSelf ? (
                          <span className="inline-flex items-center px-2 text-xs text-muted-foreground">
                            <UserX className="mr-1 h-3.5 w-3.5" />—
                          </span>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
