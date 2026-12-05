"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "./cn";

export type SwitchSize = "sm" | "default" | "lg";

export interface SwitchProps
  extends Omit<SwitchPrimitive.Root.Props, "className"> {
  size?: SwitchSize;
  /** Validation error state; outputs aria-invalid and data-invalid when used standalone */
  invalid?: boolean;
  className?: string;
}

const TRACK_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: "h-5 w-9",
  default: "h-6 w-11",
  lg: "h-7 w-[52px]",
};

const THUMB_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: "h-3.5 w-3.5 data-checked:translate-x-4 motion-safe:not-data-disabled:group-active/switch:w-[17px] motion-safe:not-data-disabled:data-checked:group-active/switch:translate-x-[13px]",
  default:
    "h-[18px] w-[18px] data-checked:translate-x-5 motion-safe:not-data-disabled:group-active/switch:w-[22px] motion-safe:not-data-disabled:data-checked:group-active/switch:translate-x-4",
  lg: "h-[22px] w-[22px] data-checked:translate-x-6 motion-safe:not-data-disabled:group-active/switch:w-[26px] motion-safe:not-data-disabled:data-checked:group-active/switch:translate-x-5",
};

export function Switch({
  size = "default",
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: SwitchProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <SwitchPrimitive.Root
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="switch"
      data-size={size}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised group/switch peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-surface-muted p-0.5 align-middle outline-none select-none",
        "after:absolute after:-inset-x-2 after:-inset-y-2",
        "transition-[background-color,border-color,box-shadow] duration-180 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-visible:border-accent focus-visible:shadow-(--shadow-focus)",
        "data-checked:border-accent data-checked:bg-accent data-checked:solid-raised-accent data-checked:hover:border-accent data-checked:hover:brightness-108",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus-visible:data-invalid:border-danger focus-visible:data-invalid:shadow-(--shadow-danger)",
        "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        TRACK_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block translate-x-0 rounded-full bg-switch-thumb shadow-sm ring-[length:var(--hairline)] ring-border",
          "transition-[translate,width,background-color,box-shadow] duration-260 ease-(--ease-spring) group-active/switch:duration-100 group-active/switch:ease-(--ease-press) motion-reduce:transition-none",
          "data-checked:bg-on-accent data-checked:ring-transparent",
          THUMB_SIZE_CLASSES[size],
        )}
      />
    </SwitchPrimitive.Root>
  );
}
