import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

/** Header skeleton shared by the resource pages. */
function HeaderSkeleton() {
  return (
    <div className="flex items-end justify-between">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
  );
}

/** Loading state for the CD / DVD catalog pages (form + card grid). */
export function CatalogSkeleton() {
  return (
    <Container className="space-y-8 py-10">
      <HeaderSkeleton />
      <div className="grid gap-8 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-xl lg:col-span-1" />
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      </div>
    </Container>
  );
}

/** Loading state for the orders page (form + list rows). */
export function OrdersSkeleton() {
  return (
    <Container className="space-y-8 py-10">
      <HeaderSkeleton />
      <div className="grid gap-8 lg:grid-cols-3">
        <Skeleton className="h-96 rounded-xl lg:col-span-1" />
        <div className="border-border space-y-px overflow-hidden rounded-xl border lg:col-span-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-[68px] rounded-none" />
          ))}
        </div>
      </div>
    </Container>
  );
}
