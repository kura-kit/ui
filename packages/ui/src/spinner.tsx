import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type SpinnerSize = "xs" | "sm" | "default" | "lg";

export interface SpinnerProps extends ComponentPropsWithRef<"svg"> {
  size?: SpinnerSize;
  /** Accessible status label when displayed standalone; role and label are omitted automatically when aria-hidden="true" */
  label?: string;
}

const SIZE_CLASSES: Record<SpinnerSize, string> = {
  xs: "size-3.5",
  sm: "size-4",
  default: "size-[18px]",
  lg: "size-6",
};

export function Spinner({
  size = "default",
  label = "Loading",
  className,
  role,
  "aria-hidden": ariaHidden,
  "aria-label": ariaLabel,
  ...props
}: SpinnerProps) {
  const decorative = ariaHidden === true || ariaHidden === "true";

  return (
    <svg
      data-slot="spinner"
      data-size={size}
      role={decorative ? undefined : (role ?? "status")}
      aria-hidden={ariaHidden}
      aria-label={decorative ? undefined : (ariaLabel ?? label)}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      className={cn("inline-block shrink-0", SIZE_CLASSES[size], className)}
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" className="opacity-18" />
      <circle
        data-spinner-arc=""
        cx="10"
        cy="10"
        r="7.5"
        pathLength={100}
      />
    </svg>
  );
}
