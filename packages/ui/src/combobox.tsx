"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { useRef, type ReactNode } from "react";
import { cn } from "./cn";
import type { InputSize } from "./input";

export const Combobox = ComboboxPrimitive.Root;
export const ComboboxValue = ComboboxPrimitive.Value;
export const ComboboxCollection = ComboboxPrimitive.Collection;
export const useComboboxFilter = ComboboxPrimitive.useFilter;

/** Creates a custom popup anchor ref to position `ComboboxContent` against an outer custom container via its `anchor` prop */
export function useComboboxAnchor() {
  return useRef<HTMLDivElement | null>(null);
}

const INPUT_GROUP_SIZE_CLASSES: Record<InputSize, string> = {
  sm: "h-8 text-xs",
  default: "h-9 text-sm",
  lg: "h-11 text-sm",
};

export interface ComboboxTriggerProps
  extends Omit<ComboboxPrimitive.Trigger.Props, "className"> {
  className?: string;
}

export function ComboboxTrigger({
  className,
  children,
  render,
  ...props
}: ComboboxTriggerProps) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      render={render}
      className={cn(
        // Defaults to a compact icon button inside the input; skip icon-button sizing when customized via `render` (e.g., Button)
        render === undefined &&
          "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--radius-control)-3px)] text-muted-foreground outline-none transition-[color,background-color,scale] duration-200 ease-(--ease-spring) hover:bg-surface-muted/70 hover:text-foreground not-data-disabled:active:scale-92 not-data-disabled:active:duration-90 not-data-disabled:active:ease-(--ease-press) motion-reduce:duration-120 motion-reduce:not-data-disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-accent-text data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="size-4"
        >
          <path
            d="M4.5 6.25L8 9.75L11.5 6.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </ComboboxPrimitive.Trigger>
  );
}

export interface ComboboxClearProps
  extends Omit<ComboboxPrimitive.Clear.Props, "className"> {
  clearLabel?: string;
  className?: string;
}

export function ComboboxClear({
  clearLabel = "Clear selection",
  className,
  children,
  ...props
}: ComboboxClearProps) {
  return (
    <ComboboxPrimitive.Clear
      aria-label={clearLabel}
      data-slot="combobox-clear"
      className={cn(
        "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[calc(var(--radius-control)-3px)] text-muted-foreground outline-none transition-[color,background-color,scale] duration-200 ease-(--ease-spring) hover:bg-surface-muted/70 hover:text-foreground not-data-disabled:active:scale-92 not-data-disabled:active:duration-90 not-data-disabled:active:ease-(--ease-press) motion-reduce:duration-120 motion-reduce:not-data-disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-accent-text data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          className="size-3.5"
        >
          <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
        </svg>
      )}
    </ComboboxPrimitive.Clear>
  );
}

export interface ComboboxInputProps
  extends Omit<ComboboxPrimitive.Input.Props, "size" | "className"> {
  size?: InputSize;
  /** `floating` renders a search input with concentric rounded corners floating at the top inside the popup (solid raised surface, used with the `search` slot of `ComboboxContent`) */
  variant?: "default" | "floating";
  showTrigger?: boolean;
  showClear?: boolean;
  invalid?: boolean;
  inputClassName?: string;
  className?: string;
  children?: ReactNode;
}

const DEFAULT_INPUT_GROUP_CLASSES = cn(
  "surface-raised input-radius",
  "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
  "hover:border-outline-border-hover",
  "focus-within:border-accent focus-within:shadow-(--shadow-focus) data-open:border-accent data-open:shadow-(--shadow-focus)",
  "has-data-invalid:border-danger has-data-invalid:hover:border-danger has-data-invalid:shadow-(--shadow-danger) focus-within:has-data-invalid:border-danger focus-within:has-data-invalid:shadow-(--shadow-danger) data-open:has-data-invalid:border-danger data-open:has-data-invalid:shadow-(--shadow-danger)",
  "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
  "data-readonly:bg-surface-muted/45",
);

const FLOATING_INPUT_GROUP_CLASSES = cn(
  // Sits inside the RimGlass popup and adheres to the single-glass-layer rule: uses a solid raised surface concentrically aligned (8px) with the outer 14px radius and 6px inset
  "surface-raised rounded-[calc(var(--radius-card)-6px)] px-1 shadow-sm",
  "transition-[border-color,box-shadow] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
  "focus-within:border-accent focus-within:shadow-(--shadow-focus)",
);

export function ComboboxInput({
  size = "default",
  variant = "default",
  showTrigger = true,
  showClear = false,
  invalid = false,
  disabled = false,
  inputClassName,
  className,
  children,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxInputProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      data-size={size}
      data-variant={variant}
      className={cn(
        "group/combobox-input flex w-full min-w-0 items-center text-foreground",
        variant === "default"
          ? DEFAULT_INPUT_GROUP_CLASSES
          : FLOATING_INPUT_GROUP_CLASSES,
        INPUT_GROUP_SIZE_CLASSES[size],
        className,
      )}
    >
      {variant === "floating" ? (
        <span
          aria-hidden="true"
          className="icon-[material-symbols--search-rounded] ml-1.5 size-4 shrink-0 text-muted-foreground"
        />
      ) : null}
      {children}
      <ComboboxPrimitive.Input
        disabled={disabled}
        aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
        data-slot="combobox-input"
        data-invalid={isInvalid ? "" : undefined}
        className={cn(
          "h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-subtle-foreground disabled:cursor-not-allowed",
          variant === "default"
            ? size === "sm"
              ? "pl-2.5 pr-1"
              : size === "lg"
                ? "pl-3.5 pr-1.5"
                : "pl-3 pr-1"
            : "px-2",
          !showTrigger && !showClear && variant === "default" && "pr-3",
          inputClassName,
        )}
        {...props}
      />
      {showClear || showTrigger ? (
        <div
          data-slot="combobox-actions"
          className="flex shrink-0 items-center gap-0.5 pr-1.5"
        >
          {showClear ? <ComboboxClear disabled={disabled} /> : null}
          {showTrigger ? <ComboboxTrigger disabled={disabled} /> : null}
        </div>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  );
}

export interface ComboboxContentProps
  extends Omit<ComboboxPrimitive.Popup.Props, "className">,
    Pick<
      ComboboxPrimitive.Positioner.Props,
      "side" | "sideOffset" | "align" | "alignOffset" | "anchor"
    > {
  /** Search bar floating at the top inside the popup (recommended: `<ComboboxInput variant="floating" />`); the list scrolls below it with top space reserved automatically */
  search?: ReactNode;
  className?: string;
}

export function ComboboxContent({
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  search,
  className,
  children,
  ...props
}: ComboboxContentProps) {
  const hasSearch = search !== undefined && search !== null;

  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50 outline-none select-none"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-floating-search={hasSearch ? "" : undefined}
          className={cn(
            "rimglass rimglass-rim group/combobox-content relative w-(--anchor-width) min-w-36 max-w-(--available-width) overflow-hidden rounded-[var(--radius-card)] text-foreground outline-none",
            className,
          )}
          {...props}
        >
          {hasSearch ? (
            <div
              data-slot="combobox-search"
              className="pointer-events-none absolute inset-x-1.5 top-1.5 z-10 *:pointer-events-auto"
            >
              {search}
            </div>
          ) : null}
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

export interface ComboboxListProps
  extends Omit<ComboboxPrimitive.List.Props, "className"> {
  className?: string;
}

export function ComboboxList({ className, ...props }: ComboboxListProps) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "max-h-[min(18rem,var(--available-height))] scroll-py-1.5 overflow-y-auto p-1 outline-none data-empty:p-0 empty:p-0",
        "group-data-floating-search/combobox-content:pt-12 group-data-floating-search/combobox-content:scroll-pt-12 group-data-floating-search/combobox-content:data-empty:pt-0 group-data-floating-search/combobox-content:empty:pt-0",
        className,
      )}
      {...props}
    />
  );
}

export interface ComboboxItemProps
  extends Omit<ComboboxPrimitive.Item.Props, "className"> {
  className?: string;
}

export function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxItemProps) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "group/combobox-item relative flex w-full cursor-default items-center gap-2 rounded-[calc(var(--radius-card)-4px)] py-1.5 pr-8 pl-2 text-sm text-foreground outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-on-accent",
        "data-disabled:pointer-events-none data-disabled:opacity-45",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:shrink-0",
        className,
      )}
      {...props}
    >
      <span className="flex flex-1 items-center gap-2 truncate">{children}</span>
      <ComboboxPrimitive.ItemIndicator
        data-slot="combobox-item-indicator"
        className="pointer-events-none absolute right-2 inline-flex size-4 items-center justify-center text-accent-text group-data-highlighted/combobox-item:text-on-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
          <path
            d="M3.25 8.5L6.5 11.75L12.75 4.75"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

export interface ComboboxEmptyProps
  extends Omit<ComboboxPrimitive.Empty.Props, "className"> {
  className?: string;
}

export function ComboboxEmpty({ className, ...props }: ComboboxEmptyProps) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "py-6 text-center text-sm text-muted-foreground empty:p-0",
        "group-data-floating-search/combobox-content:pt-14 group-data-floating-search/combobox-content:empty:pt-0",
        className,
      )}
      {...props}
    />
  );
}

export interface ComboboxGroupProps
  extends Omit<ComboboxPrimitive.Group.Props, "className"> {
  className?: string;
}

export function ComboboxGroup({ className, ...props }: ComboboxGroupProps) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn("scroll-my-1", className)}
      {...props}
    />
  );
}

export interface ComboboxLabelProps
  extends Omit<ComboboxPrimitive.GroupLabel.Props, "className"> {
  className?: string;
}

export function ComboboxLabel({ className, ...props }: ComboboxLabelProps) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-subtle-foreground select-none",
        className,
      )}
      {...props}
    />
  );
}

export interface ComboboxSeparatorProps
  extends Omit<ComboboxPrimitive.Separator.Props, "className"> {
  className?: string;
}

export function ComboboxSeparator({
  className,
  ...props
}: ComboboxSeparatorProps) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn(
        "pointer-events-none -mx-1 my-1 h-[var(--hairline)] bg-border",
        className,
      )}
      {...props}
    />
  );
}

export interface ComboboxChipsProps
  extends Omit<ComboboxPrimitive.Chips.Props, "className"> {
  invalid?: boolean;
  className?: string;
}

export function ComboboxChips({
  invalid = false,
  className,
  children,
  ...props
}: ComboboxChipsProps) {
  return (
    <ComboboxPrimitive.Chips
      render={<ComboboxPrimitive.InputGroup />}
      data-slot="combobox-chips"
      data-invalid={invalid ? "" : undefined}
      className={cn(
        "surface-raised input-radius flex min-h-9 w-full flex-wrap items-center gap-1.5 px-2 py-1 text-sm text-foreground",
        "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-within:border-accent focus-within:shadow-(--shadow-focus) data-open:border-accent data-open:shadow-(--shadow-focus)",
        "data-invalid:border-danger data-invalid:shadow-(--shadow-danger) has-data-invalid:border-danger has-data-invalid:shadow-(--shadow-danger)",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </ComboboxPrimitive.Chips>
  );
}

export interface ComboboxChipProps
  extends Omit<ComboboxPrimitive.Chip.Props, "className"> {
  showRemove?: boolean;
  removeLabel?: string;
  className?: string;
}

export function ComboboxChip({
  showRemove = true,
  removeLabel = "Remove option",
  className,
  children,
  ...props
}: ComboboxChipProps) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "group/combobox-chip inline-flex h-6 max-w-full items-center gap-1 rounded-[calc(var(--radius-control)-3px)] bg-surface-muted px-2 text-xs font-medium text-foreground soft-raised-surface-muted outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-on-accent",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        showRemove && "pr-1",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          aria-label={removeLabel}
          data-slot="combobox-chip-remove"
          className="inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-muted-foreground outline-none transition-[color,background-color,scale] duration-180 ease-(--ease-spring) hover:bg-foreground/10 hover:text-foreground active:scale-90 active:duration-90 motion-reduce:active:scale-100 group-data-highlighted/combobox-chip:text-on-accent group-data-highlighted/combobox-chip:hover:bg-white/20"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            className="size-3"
          >
            <path d="M4.75 4.75 11.25 11.25M11.25 4.75 4.75 11.25" />
          </svg>
        </ComboboxPrimitive.ChipRemove>
      ) : null}
    </ComboboxPrimitive.Chip>
  );
}

export interface ComboboxChipsInputProps
  extends Omit<ComboboxPrimitive.Input.Props, "size" | "className"> {
  invalid?: boolean;
  className?: string;
}

export function ComboboxChipsInput({
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxChipsInputProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <ComboboxPrimitive.Input
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="combobox-chip-input"
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "min-w-16 flex-1 bg-transparent px-1 py-0.5 text-sm text-foreground outline-none placeholder:text-subtle-foreground disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}
