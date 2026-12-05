"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentPropsWithRef, MouseEvent } from "react";
import { cn } from "./cn";
import type { InputSize } from "./input";

export type InputGroupAddonAlign = "inline-start" | "inline-end";

export interface InputGroupProps extends ComponentPropsWithRef<"div"> {
  size?: InputSize;
}

export interface InputGroupAddonProps extends ComponentPropsWithRef<"div"> {
  align?: InputGroupAddonAlign;
}

export type InputGroupTextProps = ComponentPropsWithRef<"span">;

export interface InputGroupInputProps
  extends Omit<InputPrimitive.Props, "size" | "className"> {
  /** Marks the validation error state, outputting aria-invalid and data-invalid */
  invalid?: boolean;
  /** Leading prefixes to automatically detect and strip; pass a string to infer equivalents (e.g., https:// and http:// are treated identically), an array for custom prefixes, or false to disable */
  stripPrefixes?: string | readonly string[] | false;
  className?: string;
}

const GROUP_SIZE_CLASSES: Record<InputSize, string> = {
  sm: "h-8 text-xs",
  default: "h-9 text-sm",
  lg: "h-11 text-sm",
};

const ADDON_ALIGN_CLASSES: Record<InputGroupAddonAlign, string> = {
  "inline-start":
    "order-first border-r-[length:var(--hairline)] border-border bg-surface-muted/55",
  "inline-end":
    "order-last border-l-[length:var(--hairline)] border-border bg-surface-muted/55",
};

export function getDefaultStripPrefixes(prefix: string): readonly string[] {
  const normalized = prefix.trim().toLowerCase();
  if (normalized === "https://" || normalized === "http://") {
    return ["https://", "http://"];
  }
  return normalized ? [prefix.trim()] : [];
}

export function stripInputPrefix(
  raw: string,
  prefixes: readonly string[],
): string {
  if (prefixes.length === 0) return raw;
  const ordered = [...prefixes]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  let next = raw;
  let matched = true;
  while (matched) {
    matched = false;
    const trimmed = next.trimStart();
    const lower = trimmed.toLowerCase();
    for (const prefix of ordered) {
      if (lower.startsWith(prefix.toLowerCase())) {
        next = trimmed.slice(prefix.length);
        matched = true;
        break;
      }
    }
  }
  return next;
}

export function InputGroup({
  size = "default",
  className,
  ...props
}: InputGroupProps) {
  return (
    <div
      role="group"
      data-slot="input-group"
      data-size={size}
      className={cn(
        "surface-raised input-radius group/input-group flex w-full min-w-0 items-stretch overflow-hidden text-foreground",
        "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-within:border-accent focus-within:shadow-(--shadow-focus)",
        "has-data-invalid:border-danger has-data-invalid:hover:border-danger has-data-invalid:shadow-(--shadow-danger) focus-within:has-data-invalid:border-danger focus-within:has-data-invalid:shadow-(--shadow-danger)",
        "has-data-disabled:pointer-events-none has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        "has-data-readonly:bg-surface-muted/45",
        GROUP_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupAddon({
  align = "inline-start",
  className,
  onMouseDown,
  ...props
}: InputGroupAddonProps) {
  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    onMouseDown?.(event);
    if (event.defaultPrevented) return;
    if (
      event.target instanceof Element &&
      event.target.closest("button, a, input, select")
    ) {
      return;
    }
    const control = event.currentTarget
      .closest('[data-slot="input-group"]')
      ?.querySelector<HTMLElement>('[data-slot="input-group-control"]');
    if (control && !control.hasAttribute("data-disabled")) {
      event.preventDefault();
      control.focus();
    }
  };

  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      onMouseDown={handleMouseDown}
      className={cn(
        "inline-flex shrink-0 cursor-text items-center gap-1.5 px-3 text-muted-foreground select-none",
        "group-data-[size=sm]/input-group:px-2.5 group-data-[size=lg]/input-group:px-3.5",
        ADDON_ALIGN_CLASSES[align],
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground group-data-[size=lg]/input-group:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupInput({
  type = "text",
  invalid = false,
  disabled = false,
  readOnly = false,
  stripPrefixes,
  className,
  onChange,
  "aria-invalid": ariaInvalid,
  ...props
}: InputGroupInputProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  const activeStripPrefixes =
    stripPrefixes === false || stripPrefixes === undefined
      ? []
      : typeof stripPrefixes === "string"
        ? getDefaultStripPrefixes(stripPrefixes)
        : stripPrefixes;

  const handleChange: InputPrimitive.Props["onChange"] =
    activeStripPrefixes.length > 0 || onChange
      ? (event) => {
          if (activeStripPrefixes.length > 0) {
            const raw = event.target.value;
            const cleaned = stripInputPrefix(raw, activeStripPrefixes);
            if (cleaned !== raw) {
              const caret = event.target.selectionStart;
              event.target.value = cleaned;
              if (caret !== null) {
                const nextCaret = Math.max(
                  0,
                  caret - (raw.length - cleaned.length),
                );
                event.target.setSelectionRange(nextCaret, nextCaret);
              }
            }
          }
          onChange?.(event);
        }
      : undefined;

  return (
    <InputPrimitive
      type={type}
      disabled={disabled}
      readOnly={readOnly}
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="input-group-control"
      data-disabled={disabled ? "" : undefined}
      data-readonly={readOnly ? "" : undefined}
      data-invalid={isInvalid ? "" : undefined}
      onChange={handleChange}
      className={cn(
        "h-full w-full min-w-0 flex-1 bg-transparent px-3 text-foreground outline-none placeholder:text-subtle-foreground",
        "group-data-[size=sm]/input-group:px-2.5 group-data-[size=lg]/input-group:px-3.5",
        "disabled:cursor-not-allowed read-only:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
