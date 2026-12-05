export const SKELETON_EXAMPLES = {
  hero: `import { Skeleton } from "@kura-kit/ui/skeleton";

export function SkeletonDemo() {
  return (
    <div className="flex items-center gap-3.5">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  );
}`,
  importCode: `import { Skeleton } from "@kura-kit/ui/skeleton";`,
  usageCode: `<Skeleton className="h-4 w-48 rounded-full" />`,
  posterCard: `import { Skeleton } from "@kura-kit/ui/skeleton";

export function SkeletonCard() {
  return (
    <div className="flex w-44 flex-col gap-2.5">
      <Skeleton className="aspect-[2/3] w-full rounded-[var(--radius-card)]" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}`,
  listRow: `import { Skeleton } from "@kura-kit/ui/skeleton";

export function SkeletonList() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3.5">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-2/3" />
            <Skeleton className="h-3 w-2/5" />
          </div>
        </div>
      ))}
    </div>
  );
}`,
  textBlock: `import { Skeleton } from "@kura-kit/ui/skeleton";

export function SkeletonText() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}`,
} as const;
