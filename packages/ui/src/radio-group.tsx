"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "./cn";

export type RadioGroupItemSize = "sm" | "default" | "lg";

export interface RadioGroupProps<Value = unknown>
  extends Omit<RadioGroupPrimitive.Props<Value>, "className"> {
  /** Marks the validation error state, outputting aria-invalid and data-invalid */
  invalid?: boolean;
  className?: string;
}

export function RadioGroup<Value = unknown>({
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: RadioGroupProps<Value>) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <RadioGroupPrimitive
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="radio-group"
      data-invalid={isInvalid ? "" : undefined}
      className={cn("grid w-full gap-3", className)}
      {...props}
    />
  );
}

export interface RadioGroupItemProps<Value = unknown>
  extends Omit<RadioPrimitive.Root.Props<Value>, "className"> {
  size?: RadioGroupItemSize;
  /** Validation error state, outputting aria-invalid and data-invalid */
  invalid?: boolean;
  className?: string;
}

const OUTER_SIZE_CLASSES: Record<RadioGroupItemSize, string> = {
  sm: "size-4",
  default: "size-[18px]",
  lg: "size-5",
};

const DOT_SIZE_CLASSES: Record<RadioGroupItemSize, string> = {
  sm: "size-1.5",
  default: "size-[7px]",
  lg: "size-2",
};

export function RadioGroupItem<Value = unknown>({
  size = "default",
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: RadioGroupItemProps<Value>) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <RadioPrimitive.Root
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="radio-group-item"
      data-size={size}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised peer relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full align-middle outline-none select-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "transition-[background-color,border-color,box-shadow,scale] duration-240 ease-(--ease-spring) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-visible:border-accent focus-visible:shadow-(--shadow-focus)",
        "data-checked:border-accent data-checked:bg-accent data-checked:solid-raised-accent data-checked:hover:border-accent data-checked:hover:brightness-108",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus-visible:data-invalid:border-danger focus-visible:data-invalid:shadow-(--shadow-danger)",
        "not-data-disabled:active:scale-93 not-data-disabled:active:duration-90 not-data-disabled:active:ease-(--ease-press) motion-reduce:not-data-disabled:active:scale-100",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        OUTER_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        keepMounted
        data-slot="radio-group-indicator"
        className="pointer-events-none flex items-center justify-center"
      >
        <span
          aria-hidden="true"
          className={cn("rounded-full bg-on-accent shadow-xs", DOT_SIZE_CLASSES[size])}
        />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}
