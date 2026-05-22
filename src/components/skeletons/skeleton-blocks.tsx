import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function SkeletonHero({ className }: { className?: string }) {
  return (
    <Skeleton
      className={cn(
        "h-[min(52vh,480px)] w-full rounded-none sm:min-h-[58vh] lg:min-h-[64vh]",
        className,
      )}
    />
  );
}

export function SkeletonNavBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8">
      <Skeleton className="h-8 w-28 rounded-md" />
      <div className="hidden gap-6 md:flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-3 w-16 rounded-md" />
        ))}
      </div>
      <Skeleton className="h-9 w-9 rounded-full md:hidden" />
    </div>
  );
}

export function SkeletonSectionHeader({ centered = false }: { centered?: boolean }) {
  return (
    <div className={cn("max-w-2xl space-y-3", centered && "mx-auto text-center")}>
      <Skeleton className={cn("h-3 w-24", centered && "mx-auto")} />
      <Skeleton className={cn("h-10 w-full max-w-md", centered && "mx-auto")} />
      <Skeleton className={cn("h-4 w-full max-w-lg", centered && "mx-auto")} />
      <Skeleton className={cn("h-4 w-[80%] max-w-md", centered && "mx-auto")} />
    </div>
  );
}

export function SkeletonPropertyCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-[66%]" />
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-3 w-14" />
          <Skeleton className="h-3 w-14" />
          <Skeleton className="h-3 w-14" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonFormColumn() {
  return (
    <div className="space-y-3 sm:space-y-4">
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
      <Skeleton className="h-36 w-full rounded-xl" />
      <div className="flex gap-3">
        <Skeleton className="h-12 w-40 rounded-xl" />
        <Skeleton className="h-12 w-28 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonFooterStack() {
  return (
    <>
      <Skeleton className="h-[min(85vh,720px)] w-full rounded-none" />
      <div className="border-t border-border bg-[#070A0D] px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Skeleton className="h-8 w-32 bg-white/10" />
            <Skeleton className="h-3 w-full max-w-xs bg-white/10" />
          </div>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-3 w-20 bg-white/10" />
              <Skeleton className="h-3 w-full bg-white/10" />
              <Skeleton className="h-3 w-[85%] bg-white/10" />
              <Skeleton className="h-3 w-[60%] bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function SkeletonMetricsBand() {
  return <Skeleton className="h-[min(85vh,720px)] w-full rounded-none" />;
}
