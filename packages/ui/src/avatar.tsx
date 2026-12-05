"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "./cn";

export type AvatarSize = "sm" | "default" | "lg";

const AVATAR_SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "size-6",
  default: "size-8",
  lg: "size-10",
};

const AVATAR_RIM_AFTER_CLASSES =
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-[length:var(--hairline)] after:border-border after:shadow-[inset_0_1px_0_0_var(--surface-raised-highlight),inset_0_-1px_0_0_var(--surface-raised-bottom-highlight)]";

function formatSingleCharFallback(children: ReactNode): ReactNode {
  if (typeof children !== "string") {
    return children;
  }
  const trimmed = children.trim();
  if (!trimmed) {
    return "";
  }
  const firstChar = Array.from(trimmed)[0] ?? "";
  return /^[a-z]$/.test(firstChar) ? firstChar.toUpperCase() : firstChar;
}

export interface AvatarProps
  extends Omit<AvatarPrimitive.Root.Props, "className"> {
  size?: AvatarSize;
  className?: string;
}

export function Avatar({
  size = "default",
  className,
  ...props
}: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex shrink-0 rounded-full select-none",
        AVATAR_RIM_AFTER_CLASSES,
        AVATAR_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export interface AvatarImageProps
  extends Omit<AvatarPrimitive.Image.Props, "className"> {
  className?: string;
}

export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full rounded-full object-cover", className)}
      {...props}
    />
  );
}

export interface AvatarFallbackProps
  extends Omit<AvatarPrimitive.Fallback.Props, "className"> {
  className?: string;
}

export function AvatarFallback({
  className,
  children,
  ...props
}: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-surface-muted text-sm leading-none font-medium text-muted-foreground",
        "group-data-[size=sm]/avatar:text-xs",
        className,
      )}
      {...props}
    >
      {formatSingleCharFallback(children)}
    </AvatarPrimitive.Fallback>
  );
}

export type AvatarBadgeProps = ComponentPropsWithRef<"span">;

export function AvatarBadge({ className, ...props }: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-accent text-on-accent ring-2 ring-surface select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden group-data-[size=sm]/avatar:[&>[data-icon]]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2 group-data-[size=default]/avatar:[&>[data-icon]]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2.5 group-data-[size=lg]/avatar:[&>[data-icon]]:size-2.5",
        className,
      )}
      {...props}
    />
  );
}

export type AvatarGroupProps = ComponentPropsWithRef<"div">;

export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-surface",
        className,
      )}
      {...props}
    />
  );
}

export type AvatarGroupCountProps = ComponentPropsWithRef<"div">;

export function AvatarGroupCount({
  className,
  ...props
}: AvatarGroupCountProps) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-medium text-muted-foreground ring-2 ring-surface tabular-nums",
        AVATAR_RIM_AFTER_CLASSES,
        "group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6",
        "[&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className,
      )}
      {...props}
    />
  );
}
