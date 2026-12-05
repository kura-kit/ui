"use client";

import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { createContext, useContext, type ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type OTPFieldSize = "sm" | "default" | "lg";

export type OTPFieldGroupVariant = "separated" | "joined";

export type OTPValidationType = OTPFieldPrimitive.Root.ValidationType;

interface OTPFieldContextValue {
  size: OTPFieldSize;
  invalid: boolean;
}

const OTPFieldContext = createContext<OTPFieldContextValue>({
  size: "default",
  invalid: false,
});

const SLOT_SIZE_CLASSES: Record<OTPFieldSize, string> = {
  sm: "size-9 text-sm",
  default: "size-10 text-base",
  lg: "size-12 text-lg",
};

export interface OTPFieldProps
  extends Omit<OTPFieldPrimitive.Root.Props, "className"> {
  size?: OTPFieldSize;
  /** Marks the validation error state and propagates aria-invalid and data-invalid down to all slots */
  invalid?: boolean;
  className?: string;
}

export function OTPField({
  size = "default",
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: OTPFieldProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <OTPFieldContext value={{ size, invalid: isInvalid }}>
      <OTPFieldPrimitive.Root
        aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
        data-slot="otp-field"
        data-size={size}
        data-invalid={isInvalid ? "" : undefined}
        className={cn(
          "group/otp-field inline-flex items-center gap-2 has-data-disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </OTPFieldContext>
  );
}

export interface OTPFieldGroupProps extends ComponentPropsWithRef<"div"> {
  /** `separated` renders standalone raised slots; `joined` renders a seamlessly joined group of slots */
  variant?: OTPFieldGroupVariant;
}

export function OTPFieldGroup({
  variant = "separated",
  className,
  ...props
}: OTPFieldGroupProps) {
  return (
    <div
      data-slot="otp-field-group"
      data-variant={variant}
      className={cn(
        "group/otp-group inline-flex items-center",
        variant === "separated" ? "gap-2" : "gap-0",
        className,
      )}
      {...props}
    />
  );
}

export interface OTPFieldSlotProps
  extends Omit<OTPFieldPrimitive.Input.Props, "size" | "className"> {
  size?: OTPFieldSize;
  invalid?: boolean;
  className?: string;
}

export function OTPFieldSlot({
  size,
  invalid = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: OTPFieldSlotProps) {
  const ctx = useContext(OTPFieldContext);
  const resolvedSize = size ?? ctx.size;
  const isInvalid =
    invalid ||
    ctx.invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <OTPFieldPrimitive.Input
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="otp-field-slot"
      data-size={resolvedSize}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised input-radius relative shrink-0 text-center font-mono font-semibold text-foreground caret-accent outline-none tabular-nums",
        "selection:bg-transparent selection:text-foreground read-only:selection:text-muted-foreground",
        "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus:z-10 focus:border-accent focus:shadow-(--shadow-focus)",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus:data-invalid:border-danger focus:data-invalid:shadow-(--shadow-danger)",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "read-only:bg-surface-muted/45 read-only:text-muted-foreground data-readonly:bg-surface-muted/45",
        "group-data-[variant=joined]/otp-group:rounded-none group-data-[variant=joined]/otp-group:first:rounded-l-[var(--radius-control)] group-data-[variant=joined]/otp-group:last:rounded-r-[var(--radius-control)] group-data-[variant=joined]/otp-group:not-first:-ml-px",
        SLOT_SIZE_CLASSES[resolvedSize],
        className,
      )}
      {...props}
    />
  );
}

/** Alias for `OTPFieldSlot`, matching Base UI's `OTPField.Input` naming */
export const OTPFieldInput = OTPFieldSlot;

export interface OTPFieldSeparatorProps
  extends Omit<OTPFieldPrimitive.Separator.Props, "className"> {
  className?: string;
}

export function OTPFieldSeparator({
  className,
  children,
  ...props
}: OTPFieldSeparatorProps) {
  return (
    <OTPFieldPrimitive.Separator
      aria-hidden="true"
      data-slot="otp-field-separator"
      className={cn(
        "inline-flex shrink-0 items-center justify-center px-0.5 text-muted-foreground select-none",
        className,
      )}
      {...props}
    >
      {children ?? (
        <span className="h-0.5 w-2.5 rounded-full bg-border-strong" />
      )}
    </OTPFieldPrimitive.Separator>
  );
}
