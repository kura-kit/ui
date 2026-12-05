import { cn } from "@kurakit/ui/cn";
import type { ReactNode } from "react";

export function ShowcaseCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "surface-raised flex flex-col gap-4 rounded-[var(--radius-card)] p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ShowcaseCardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {description ? (
          <p className="text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
