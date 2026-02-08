import { Skeleton } from "@/components/ui/skeleton";

export default function MarketplaceLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-4 w-72" />
      </div>
      <Skeleton className="h-[72px] w-full" />
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-card">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="grid h-[72px] grid-cols-1 items-center gap-3 border-b border-border-subtle px-4 py-3 md:grid-cols-[2.4fr_1fr_0.8fr_0.8fr_auto]"
          >
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-64" />
            </div>
            <div className="hidden md:block">
              <Skeleton className="h-6 w-24" />
            </div>
            <div className="hidden md:block">
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="hidden md:block">
              <Skeleton className="h-4 w-20" />
            </div>
            <div className="hidden md:flex md:justify-end">
              <Skeleton className="h-9 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
