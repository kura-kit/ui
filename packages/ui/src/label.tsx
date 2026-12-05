import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export interface LabelProps extends ComponentPropsWithRef<"label"> {
  /** Marks the associated form control as required, rendering a visual asterisk and the data-required attribute */
  required?: boolean;
  /** Explicit disabled state; also responds automatically to peer-disabled, peer-data-disabled, has-[:disabled], has-data-disabled, and group-data-[disabled=true] */
  disabled?: boolean;
}

export function Label({
  required = false,
  disabled = false,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      data-slot="label"
      data-required={required ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm leading-none font-medium text-foreground select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        "peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50",
        "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        "has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="-ml-1 text-danger-text">
          *
        </span>
      ) : null}
    </label>
  );
}
