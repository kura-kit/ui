import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type SkeletonProps = ComponentPropsWithRef<"div">;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("skeleton-shimmer", className)}
      {...props}
    />
  );
}
