import { Skeleton } from "@/components/ui/skeleton";

import {
  AdminDashboardContentSkeleton,
  AdminPanelPageSkeleton,
} from "@/components/skeletons/admin-skeleton-blocks";
import {
  SkeletonFooterStack,
  SkeletonFormColumn,
  SkeletonHero,
  SkeletonMetricsBand,
  SkeletonNavBar,
  SkeletonPropertyCard,
  SkeletonSectionHeader,
} from "@/components/skeletons/skeleton-blocks";

export function HomePageSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative min-h-screen">
        <Skeleton className="absolute inset-0 rounded-none" />
        <SkeletonNavBar />
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pt-24">
          <Skeleton className="h-24 w-72 max-w-[85vw] rounded-lg sm:h-28 sm:w-96" />
          <Skeleton className="mt-6 h-3 w-64 max-w-full rounded-md" />
          <Skeleton className="mt-10 h-12 w-[min(100%,28rem)] rounded-sm" />
        </div>
      </div>
      <section className="border-t border-border px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SkeletonSectionHeader centered />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonPropertyCard key={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-muted/30 px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          <div className="space-y-4">
            <SkeletonSectionHeader />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function SubPageSkeleton({ sections = 2 }: { sections?: number }) {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <SkeletonHero />
        <SkeletonNavBar />
        <div className="absolute bottom-8 left-5 right-5 sm:left-8 sm:bottom-12 lg:left-12">
          <Skeleton className="h-3 w-20 rounded-md bg-primary/20" />
          <Skeleton className="mt-4 h-12 w-full max-w-lg rounded-md bg-primary/20" />
          <Skeleton className="mt-4 h-4 w-full max-w-xl rounded-md bg-primary/20" />
          <Skeleton className="mt-6 h-11 w-40 rounded-full bg-primary/20" />
        </div>
      </div>
      {Array.from({ length: sections }).map((_, i) => (
        <section
          key={i}
          className={`border-t border-border px-5 py-16 sm:px-8 sm:py-20 lg:px-12 ${i % 2 === 1 ? "bg-muted/25" : "bg-white"}`}
        >
          <div className="mx-auto max-w-7xl">
            <SkeletonSectionHeader />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, j) => (
                <Skeleton key={j} className="aspect-[4/3] w-full rounded-2xl" />
              ))}
            </div>
          </div>
        </section>
      ))}
      <SkeletonFooterStack />
    </main>
  );
}

export function ListingsPageSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <SkeletonHero />
        <SkeletonNavBar />
      </div>
      <section className="border-t border-border px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row">
          <Skeleton className="hidden h-[480px] w-72 shrink-0 rounded-2xl lg:block" />
          <div className="min-w-0 flex-1 space-y-4">
            <Skeleton className="h-12 w-full rounded-xl" />
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonPropertyCard key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <SkeletonMetricsBand />
      <section className="border-t border-border px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SkeletonSectionHeader />
          <div className="mt-10 flex gap-4 overflow-hidden">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-72 shrink-0 rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function PropertyDetailSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <Skeleton className="h-16 w-full rounded-none" />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <Skeleton className="aspect-[16/10] w-full rounded-2xl lg:aspect-[16/9]" />
          <div className="grid grid-cols-4 gap-2 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full rounded-lg" />
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-10 w-full max-w-2xl" />
            <Skeleton className="h-4 w-40" />
            <div className="flex gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-20 rounded-lg" />
              ))}
            </div>
            <Skeleton className="h-40 w-full rounded-xl" />
          </div>
          <Skeleton className="h-80 w-full rounded-2xl" />
        </div>
      </div>
      <SkeletonFooterStack />
    </main>
  );
}

export function AboutPageSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative min-h-screen">
        <Skeleton className="absolute inset-0 rounded-none" />
        <SkeletonNavBar />
        <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-end gap-8 px-5 pb-16 pt-28 lg:grid-cols-2 lg:px-8">
          <div className="space-y-4">
            <Skeleton className="h-12 w-full max-w-md rounded-md bg-primary/20" />
            <Skeleton className="h-4 w-full max-w-lg rounded-md bg-primary/20" />
            <Skeleton className="h-14 w-full max-w-md rounded-full bg-primary/20" />
          </div>
          <Skeleton className="aspect-[4/3] w-full max-w-md justify-self-end rounded-2xl bg-primary/20 lg:aspect-square" />
        </div>
      </div>
      <section className="border-t border-border px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <SkeletonSectionHeader />
          <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-none" />
          ))}
        </div>
      </section>
      <section className="bg-[#070A0D] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SkeletonSectionHeader />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-40 w-full rounded-2xl bg-white/10" />
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[6/5] w-full rounded-2xl" />
          ))}
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function FormPageSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <SkeletonHero />
        <SkeletonNavBar />
      </div>
      <section className="border-t border-border px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            <Skeleton className="h-12 w-12 rounded-lg" />
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-10 w-full max-w-md" />
            <Skeleton className="h-20 w-full max-w-lg" />
          </div>
          <SkeletonFormColumn />
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function OffMarketPageSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <SkeletonHero />
        <SkeletonNavBar />
      </div>
      <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-none" />
        ))}
      </div>
      <section className="border-t border-border px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SkeletonSectionHeader />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#070A0D] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SkeletonSectionHeader />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <Skeleton className="aspect-[16/11] w-full rounded-2xl bg-white/10 lg:col-span-2 lg:row-span-2 lg:min-h-[420px]" />
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] w-full rounded-2xl bg-white/10" />
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <SkeletonSectionHeader />
          <SkeletonFormColumn />
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function BlogListingSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative">
        <SkeletonHero />
        <SkeletonNavBar />
      </div>
      <section className="border-t border-border px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-between gap-4">
            <SkeletonSectionHeader />
            <div className="flex gap-3">
              <Skeleton className="h-9 w-48 rounded-md" />
              <Skeleton className="h-9 w-40 rounded-md" />
            </div>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            <div className="space-y-4 p-4">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
      <SkeletonFooterStack />
    </main>
  );
}

export function BlogPostSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Skeleton className="h-4 w-24" />
        <div className="mt-8 flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-20 rounded-full" />
          ))}
        </div>
        <Skeleton className="mt-6 h-12 w-full max-w-3xl" />
        <Skeleton className="mt-4 h-4 w-48" />
        <Skeleton className="mt-10 aspect-[16/9] w-full rounded-2xl" />
        <div className="mt-12 space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className={i % 3 === 0 ? "h-6 w-[66%]" : "h-4 w-full"} />
          ))}
        </div>
      </article>
      <SkeletonFooterStack />
    </main>
  );
}

export function AuthPageSkeleton() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Skeleton className="absolute inset-0 rounded-none" />
      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-end px-6 pb-10 pt-24 lg:px-14">
          <Skeleton className="h-8 w-8 rounded-md bg-white/20" />
          <Skeleton className="mt-4 h-20 w-full max-w-xl rounded-md bg-white/20" />
          <Skeleton className="mt-6 h-4 w-40 rounded-md bg-white/20" />
        </div>
        <div className="flex flex-1 items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-[440px] space-y-6 rounded-[28px] bg-white p-10 shadow-lg">
            <Skeleton className="h-14 w-40" />
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-4 w-56 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}

import {
  SkeletonAdminSidebar,
  SkeletonAdminTopHeader,
} from "@/components/skeletons/admin-skeleton-blocks";

export function AdminShellSkeleton() {
  return (
    <div className="admin-shell flex min-h-screen bg-background">
      <SkeletonAdminSidebar />
      <div className="min-w-0 flex-1 p-3 md:p-4 lg:p-5">
        <div className="flex min-h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-[28px] border border-border/60 bg-card shadow-elevated">
          <SkeletonAdminTopHeader />
          <div className="min-h-0 flex-1 overflow-auto p-5 md:p-8">
            <AdminDashboardContentSkeleton />
          </div>
        </div>
      </div>
    </div>
  );
}

/** @deprecated Use AdminPanelPageSkeleton — kept as alias for existing imports */
export function AdminSimplePageSkeleton() {
  return <AdminPanelPageSkeleton />;
}

export function CommercialLandingSkeleton() {
  return <SubPageSkeleton sections={3} />;
}
