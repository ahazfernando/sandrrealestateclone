import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function SkeletonAdminSidebar({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <aside
      aria-hidden
      className={cn(
        "hidden shrink-0 flex-col bg-sidebar md:flex",
        collapsed ? "w-[72px]" : "w-[260px]",
      )}
    >
      <div className={cn("flex flex-1 flex-col gap-6", collapsed ? "items-center p-3" : "p-5")}>
        <div className={cn("space-y-2", collapsed && "flex flex-col items-center")}>
          <Skeleton className={cn("rounded-lg", collapsed ? "h-9 w-9" : "h-10 w-36")} />
          {!collapsed ? <Skeleton className="h-3 w-24" /> : null}
        </div>

        {!collapsed ? (
          <Skeleton className="h-11 w-full rounded-xl" />
        ) : (
          <Skeleton className="h-10 w-10 rounded-xl" />
        )}

        <div className="flex flex-1 flex-col gap-2">
          {!collapsed ? <Skeleton className="mb-1 h-3 w-20" /> : null}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3",
                collapsed && "justify-center",
              )}
            >
              <Skeleton className="h-9 w-9 shrink-0 rounded-lg" />
              {!collapsed ? <Skeleton className="h-4 flex-1 max-w-[140px]" /> : null}
            </div>
          ))}
        </div>

        {!collapsed ? (
          <Skeleton className="mt-auto h-36 w-full rounded-2xl" />
        ) : (
          <Skeleton className="mt-auto h-10 w-10 rounded-xl" />
        )}
      </div>
    </aside>
  );
}

export function SkeletonAdminTopHeader() {
  return (
    <div
      aria-hidden
      className="flex shrink-0 items-center justify-between gap-4 border-b border-border px-5 py-3.5 md:px-8 md:py-4"
    >
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="flex items-center gap-2.5 sm:gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="hidden space-y-1.5 sm:block">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-36" />
        </div>
        <Skeleton className="hidden h-8 w-px sm:block" />
        <Skeleton className="h-10 w-10 rounded-full" />
        <Skeleton className="h-10 w-24 rounded-full" />
      </div>
    </div>
  );
}

export function AdminPageHeaderSkeleton({
  withPublicLink = false,
}: {
  withPublicLink?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-2">
        <Skeleton className="h-9 w-40 md:h-10 md:w-52" />
        <Skeleton className="h-4 w-full max-w-md" />
        <Skeleton className="h-4 w-[85%] max-w-sm" />
      </div>
      {withPublicLink ? <Skeleton className="h-11 w-32 rounded-xl" /> : null}
    </div>
  );
}

export function AdminToolbarSkeleton() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <Skeleton className="h-4 w-56 max-w-full" />
      <Skeleton className="h-10 w-28 rounded-xl" />
    </div>
  );
}

export function AdminTableSkeleton({
  rows = 5,
  columns = 5,
}: {
  rows?: number;
  columns?: number;
}) {
  return (
    <div className="p-4 sm:p-6">
      <div className="flex gap-4 border-b border-border pb-4">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn("h-4", i === columns - 1 ? "ml-auto w-16" : "w-20 flex-1 max-w-[120px]")}
          />
        ))}
      </div>
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, row) => (
          <div key={row} className="flex items-center gap-4 py-4">
            {Array.from({ length: columns }).map((_, col) => (
              <Skeleton
                key={col}
                className={cn(
                  "h-4",
                  col === 0 ? "w-40 max-w-[40%]" : col === columns - 1 ? "ml-auto h-8 w-24" : "w-24 flex-1",
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminTableCardSkeleton({
  rows = 5,
  columns = 5,
}: {
  rows?: number;
  columns?: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <AdminTableSkeleton rows={rows} columns={columns} />
    </div>
  );
}

export function AdminListSkeleton({ items = 4 }: { items?: number }) {
  return (
    <ul className="mt-6 space-y-4">
      {Array.from({ length: items }).map((_, i) => (
        <li key={i} className="space-y-2">
          <div className="flex justify-between">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3.5 w-8" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </li>
      ))}
    </ul>
  );
}

export function AdminDashboardContentSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-10 w-64 max-w-full" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="grid grid-cols-1 gap-5 md:gap-6 xl:grid-cols-3">
        <div className="space-y-5 md:space-y-6 xl:col-span-2">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-72 w-full rounded-2xl" />
          <Skeleton className="h-80 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
        <div className="space-y-5 md:space-y-6">
          <Skeleton className="h-80 w-full rounded-2xl" />
          <Skeleton className="h-72 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function AdminSettingsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Skeleton className="h-64 w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
      <Skeleton className="h-56 w-full rounded-2xl lg:col-span-2" />
    </div>
  );
}

export function AdminReportsSkeleton() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <Skeleton className="h-80 w-full rounded-2xl xl:col-span-2" />
      <div className="rounded-2xl border border-border bg-card p-6">
        <Skeleton className="h-6 w-36" />
        <Skeleton className="mt-2 h-4 w-48" />
        <AdminListSkeleton items={5} />
      </div>
    </div>
  );
}

export function AdminPanelPageSkeleton({
  withPublicLink = false,
  tableRows = 5,
  tableColumns = 5,
}: {
  withPublicLink?: boolean;
  tableRows?: number;
  tableColumns?: number;
}) {
  return (
    <div className="space-y-6">
      <AdminPageHeaderSkeleton withPublicLink={withPublicLink} />
      <AdminToolbarSkeleton />
      <AdminTableCardSkeleton rows={tableRows} columns={tableColumns} />
    </div>
  );
}

export function AdminInquiryPageSkeleton({ withPublicLink = false }: { withPublicLink?: boolean }) {
  return (
    <div className="space-y-6">
      <AdminPageHeaderSkeleton withPublicLink={withPublicLink} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-2xl" />
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row">
        <Skeleton className="h-10 flex-1 rounded-xl" />
        <Skeleton className="h-10 w-full rounded-xl sm:w-44" />
      </div>
      <AdminTableCardSkeleton rows={6} columns={6} />
    </div>
  );
}

export function AdminUsersPageSkeleton() {
  return (
    <div className="space-y-6">
      <AdminPageHeaderSkeleton />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Skeleton className="h-4 w-48" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>
      <AdminTableCardSkeleton rows={5} columns={5} />
    </div>
  );
}

export function AdminListingsPageSkeleton() {
  return (
    <div className="space-y-6">
      <AdminPageHeaderSkeleton withPublicLink />
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-48 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
