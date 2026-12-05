import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type EmptyMediaVariant = "default" | "icon";

export type EmptyProps = ComponentPropsWithRef<"div">;

export function Empty({ className, ...props }: EmptyProps) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-[var(--radius-card)] border-dashed border-border-strong p-6 text-center text-balance md:p-12",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyHeaderProps = ComponentPropsWithRef<"div">;

export function EmptyHeader({ className, ...props }: EmptyHeaderProps) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex max-w-sm flex-col items-center gap-2 text-center",
        className,
      )}
      {...props}
    />
  );
}

export interface EmptyMediaProps extends ComponentPropsWithRef<"div"> {
  variant?: EmptyMediaVariant;
}

const MEDIA_VARIANT_CLASSES: Record<EmptyMediaVariant, string> = {
  default: "bg-transparent",
  icon: "surface-raised flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] text-foreground [&_svg:not([class*='size-'])]:size-5",
};

export function EmptyMedia({
  variant = "default",
  className,
  ...props
}: EmptyMediaProps) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(
        "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
        MEDIA_VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  );
}

export type EmptyTitleProps = ComponentPropsWithRef<"div">;

export function EmptyTitle({ className, ...props }: EmptyTitleProps) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "text-base font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyDescriptionProps = ComponentPropsWithRef<"p">;

export function EmptyDescription({
  className,
  ...props
}: EmptyDescriptionProps) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-accent-text",
        className,
      )}
      {...props}
    />
  );
}

export type EmptyContentProps = ComponentPropsWithRef<"div">;

export function EmptyContent({ className, ...props }: EmptyContentProps) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
        className,
      )}
      {...props}
    />
  );
}
