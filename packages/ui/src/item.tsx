"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type { useRender } from "@base-ui/react/use-render";
import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";
import { RenderSlot } from "./render-slot";

export type ItemVariant = "default" | "outline" | "muted";

export type ItemSize = "default" | "sm" | "xs";

export interface ItemVariantOptions {
  variant?: ItemVariant;
  size?: ItemSize;
  className?: string;
}

export interface ItemProps
  extends ComponentPropsWithRef<"div">,
    Omit<ItemVariantOptions, "className"> {
  /** Base UI-style polymorphic rendering, e.g., `render={<Link href="..." />}` or `render={<button type="button" />}` */
  render?: useRender.RenderProp<Record<string, never>>;
}

const ITEM_VARIANT_CLASSES: Record<ItemVariant, string> = {
  default: "border border-transparent bg-transparent",
  outline:
    "surface-raised [a]:hover:border-outline-border-hover [button]:hover:border-outline-border-hover",
  muted: "border border-transparent bg-surface-muted/55",
};

const ITEM_SIZE_CLASSES: Record<ItemSize, string> = {
  default: "gap-3.5 px-4 py-3.5",
  sm: "gap-2.5 px-3 py-2.5",
  xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0",
};

const ITEM_BASE_CLASSES =
  "group/item flex w-full flex-wrap items-center rounded-[var(--radius-card)] text-sm text-foreground outline-none transition-[background-color,border-color,box-shadow,color,scale] duration-200 ease-(--ease-spring) [a]:cursor-pointer [a]:hover:bg-surface-muted/60 [a]:active:scale-[0.99] [a]:active:duration-90 [a]:active:ease-(--ease-press) [button]:cursor-pointer [button]:hover:bg-surface-muted/60 [button]:active:scale-[0.99] [button]:active:duration-90 [button]:active:ease-(--ease-press) motion-reduce:duration-120 motion-reduce:[a]:active:scale-100 motion-reduce:[button]:active:scale-100 focus-visible:border-accent focus-visible:shadow-(--shadow-focus)";

/** Shared visual class names for Item and polymorphic links/buttons */
export function itemVariants({
  variant = "default",
  size = "default",
  className,
}: ItemVariantOptions = {}): string {
  return cn(
    ITEM_BASE_CLASSES,
    ITEM_VARIANT_CLASSES[variant],
    ITEM_SIZE_CLASSES[size],
    className,
  );
}

export type ItemGroupProps = ComponentPropsWithRef<"div">;

export function ItemGroup({ className, ...props }: ItemGroupProps) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2 has-data-[slot=item-separator]:gap-0",
        className,
      )}
      {...props}
    />
  );
}

export interface ItemSeparatorProps
  extends Omit<SeparatorPrimitive.Props, "className"> {
  className?: string;
}

export function ItemSeparator({
  orientation = "horizontal",
  className,
  ...props
}: ItemSeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="item-separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "vertical" ? "mx-2 h-auto w-px self-stretch" : "my-2 h-px w-full",
        className,
      )}
      {...props}
    />
  );
}

export function Item({
  variant = "default",
  size = "default",
  className,
  render,
  ...props
}: ItemProps) {
  const mergedClassName = itemVariants({ variant, size, className });

  if (render !== undefined) {
    return (
      <RenderSlot
        defaultTagName="div"
        render={render}
        slotProps={{
          "data-slot": "item",
          "data-variant": variant,
          "data-size": size,
          className: mergedClassName,
          ...props,
        }}
      />
    );
  }

  return (
    <div
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={mergedClassName}
      {...props}
    />
  );
}

export type ItemMediaVariant = "default" | "icon" | "image";

export interface ItemMediaVariantOptions {
  variant?: ItemMediaVariant;
  className?: string;
}

export interface ItemMediaProps
  extends ComponentPropsWithRef<"div">,
    Omit<ItemMediaVariantOptions, "className"> {}

const ITEM_MEDIA_VARIANT_CLASSES: Record<ItemMediaVariant, string> = {
  default: "bg-transparent",
  icon: "h-5 w-[18px] bg-transparent text-foreground [&_svg:not([class*='size-'])]:size-[18px] [&_[data-icon]:not([class*='size-'])]:size-[18px]",
  image:
    "size-10 overflow-hidden rounded-[var(--radius-control)] group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-7 [&_img]:size-full [&_img]:object-cover",
};

const ITEM_MEDIA_BASE_CLASSES =
  "flex shrink-0 items-center justify-center gap-2 self-center group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none [&_[data-icon]]:pointer-events-none";

export function itemMediaVariants({
  variant = "default",
  className,
}: ItemMediaVariantOptions = {}): string {
  return cn(ITEM_MEDIA_BASE_CLASSES, ITEM_MEDIA_VARIANT_CLASSES[variant], className);
}

export function ItemMedia({
  variant = "default",
  className,
  ...props
}: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={itemMediaVariants({ variant, className })}
      {...props}
    />
  );
}

export type ItemContentProps = ComponentPropsWithRef<"div">;

export function ItemContent({ className, ...props }: ItemContentProps) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0.5 [&+[data-slot=item-content]]:flex-none",
        className,
      )}
      {...props}
    />
  );
}

export type ItemTitleProps = ComponentPropsWithRef<"div">;

export function ItemTitle({ className, ...props }: ItemTitleProps) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-5 font-medium text-foreground underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

export type ItemDescriptionProps = ComponentPropsWithRef<"p">;

export function ItemDescription({ className, ...props }: ItemDescriptionProps) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-left text-sm leading-normal font-normal text-balance text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-accent-text",
        className,
      )}
      {...props}
    />
  );
}

export type ItemActionsProps = ComponentPropsWithRef<"div">;

export function ItemActions({ className, ...props }: ItemActionsProps) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  );
}

export type ItemHeaderProps = ComponentPropsWithRef<"div">;

export function ItemHeader({ className, ...props }: ItemHeaderProps) {
  return (
    <div
      data-slot="item-header"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export type ItemFooterProps = ComponentPropsWithRef<"div">;

export function ItemFooter({ className, ...props }: ItemFooterProps) {
  return (
    <div
      data-slot="item-footer"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}
