"use client";

import type { useRender } from "@base-ui/react/use-render";
import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";
import { RenderSlot } from "./render-slot";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "glass";

export interface BadgeVariantOptions {
  variant?: BadgeVariant;
  className?: string;
}

export interface BadgeProps
  extends ComponentPropsWithRef<"span">,
    Omit<BadgeVariantOptions, "className"> {
  /** Base UI-style polymorphic rendering, e.g., `render={<Link href="..." />}` */
  render?: useRender.RenderProp<Record<string, never>>;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-accent text-on-accent solid-raised-accent",
  secondary:
    "bg-surface-muted text-foreground soft-raised-surface-muted",
  outline: "surface-raised text-foreground",
  ghost: "bg-transparent text-muted-foreground",
  destructive: "bg-danger text-on-danger solid-raised-danger",
  success:
    "bg-success-container text-on-success-container soft-raised-success",
  warning:
    "bg-warning-container text-on-warning-container soft-raised-warning",
  danger:
    "bg-danger-container text-on-danger-container soft-raised-danger",
  info: "bg-info-container text-on-info-container soft-raised-info",
  // Only for standalone top-level floating badges; never nest inside a frosted glass container
  glass: "rimglass rimglass-rim text-foreground",
};

const BASE_CLASSES =
  "badge-radius inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap px-2 py-0.5 text-xs font-medium leading-4 select-none has-data-[icon=inline-start]:pl-1.5 has-data-[icon=inline-end]:pr-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:shrink-0 [a]:cursor-pointer [a]:transition-[color,background-color,border-color,opacity,scale] [a]:duration-180 [a]:ease-(--ease-spring) [a]:active:scale-96 [a]:active:duration-90 [a]:active:ease-(--ease-press) [button]:cursor-pointer [button]:transition-[color,background-color,border-color,opacity,scale] [button]:duration-180 [button]:ease-(--ease-spring) [button]:active:scale-96 [button]:active:duration-90 [button]:active:ease-(--ease-press) motion-reduce:[a]:duration-120 motion-reduce:[a]:active:scale-100 motion-reduce:[button]:duration-120 motion-reduce:[button]:active:scale-100";

/** Shared visual class names for Badge and <Link>/<a> */
export function badgeVariants({
  variant = "default",
  className,
}: BadgeVariantOptions = {}): string {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);
}

export function Badge({
  variant = "default",
  className,
  render,
  ...props
}: BadgeProps) {
  const mergedClassName = badgeVariants({ variant, className });

  if (render !== undefined) {
    return (
      <RenderSlot
        defaultTagName="span"
        render={render}
        slotProps={{
          "data-slot": "badge",
          className: mergedClassName,
          ...props,
        }}
      />
    );
  }

  return (
    <span data-slot="badge" className={mergedClassName} {...props} />
  );
}
