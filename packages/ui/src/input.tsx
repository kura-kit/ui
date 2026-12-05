"use client";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "./cn";

export type InputSize = "sm" | "default" | "lg";

export interface InputProps
  extends Omit<InputPrimitive.Props, "size" | "className"> {
  size?: InputSize;
  /** Marks the validation error state, outputting aria-invalid and data-invalid */
  invalid?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<InputSize, string> = {
  sm: "h-8 px-2.5 text-xs",
  default: "h-9 px-3 text-sm",
  lg: "h-11 px-3.5 text-sm",
};

export function Input({
  size = "default",
  type = "text",
  invalid = false,
  disabled = false,
  readOnly = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <InputPrimitive
      type={type}
      disabled={disabled}
      readOnly={readOnly}
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="input"
      data-size={size}
      data-disabled={disabled ? "" : undefined}
      data-readonly={readOnly ? "" : undefined}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised input-radius peer flex w-full min-w-0 text-foreground placeholder:text-subtle-foreground outline-none",
        "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-visible:border-accent focus-visible:shadow-(--shadow-focus)",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus-visible:data-invalid:border-danger focus-visible:data-invalid:shadow-(--shadow-danger)",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "read-only:bg-surface-muted/45 read-only:text-muted-foreground",
        "file:mr-2.5 file:inline-flex file:h-full file:cursor-pointer file:items-center file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-foreground",
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
