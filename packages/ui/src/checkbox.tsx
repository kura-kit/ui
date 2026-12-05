"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "./cn";

export type CheckboxSize = "sm" | "default" | "lg";

export interface CheckboxProps
  extends Omit<CheckboxPrimitive.Root.Props, "className"> {
  size?: CheckboxSize;
  /** Validation error state; outputs aria-invalid and data-invalid when used standalone */
  invalid?: boolean;
  className?: string;
}

const BOX_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: "size-4 rounded-[4.5px]",
  default: "size-[18px] rounded-[5px]",
  lg: "size-5 rounded-[6px]",
};

const ICON_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: "size-3",
  default: "size-3.5",
  lg: "size-4",
};

export function Checkbox({
  size = "default",
  indeterminate = false,
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <CheckboxPrimitive.Root
      indeterminate={indeterminate}
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="checkbox"
      data-size={size}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised peer relative inline-flex shrink-0 cursor-pointer items-center justify-center align-middle outline-none select-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "transition-[background-color,border-color,box-shadow,scale] duration-240 ease-(--ease-spring) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-visible:border-accent focus-visible:shadow-(--shadow-focus)",
        "data-checked:border-accent data-checked:bg-accent data-checked:solid-raised-accent data-checked:hover:border-accent data-checked:hover:brightness-108",
        "data-indeterminate:border-accent data-indeterminate:bg-accent data-indeterminate:solid-raised-accent data-indeterminate:hover:border-accent data-indeterminate:hover:brightness-108",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus-visible:data-invalid:border-danger focus-visible:data-invalid:shadow-(--shadow-danger)",
        "not-data-disabled:active:scale-93 not-data-disabled:active:duration-90 not-data-disabled:active:ease-(--ease-press) motion-reduce:not-data-disabled:active:scale-100",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        BOX_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        keepMounted
        data-slot="checkbox-indicator"
        className="pointer-events-none grid place-content-center text-on-accent"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={ICON_SIZE_CLASSES[size]}
        >
          {indeterminate ? (
            <path d="M4.2 8h7.6" />
          ) : (
            <path d="m3.8 8.3 2.7 2.7L12.2 5.2" />
          )}
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
