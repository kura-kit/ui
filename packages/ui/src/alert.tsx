import type { ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type AlertVariant =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "destructive";

export interface AlertProps extends ComponentPropsWithRef<"div"> {
  variant?: AlertVariant;
}

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  default:
    "surface-raised text-foreground *:data-[slot=alert-description]:text-muted-foreground",
  info: "surface-raised border-info/25 bg-info-container/35 text-info-text *:data-[slot=alert-description]:text-info-text/85",
  success:
    "surface-raised border-success/25 bg-success-container/35 text-success-text *:data-[slot=alert-description]:text-success-text/85",
  warning:
    "surface-raised border-warning/25 bg-warning-container/35 text-warning-text *:data-[slot=alert-description]:text-warning-text/85",
  destructive:
    "surface-raised border-danger/25 bg-danger-container/35 text-danger-text *:data-[slot=alert-description]:text-danger-text/85",
};

export function Alert({
  variant = "default",
  className,
  ...props
}: AlertProps) {
  return (
    <div
      role="alert"
      data-slot="alert"
      data-variant={variant}
      className={cn(
        "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-[var(--radius-card)] px-4 py-3.5 text-sm",
        "has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-3",
        "has-[>[data-icon]]:grid-cols-[1rem_1fr] has-[>[data-icon]]:gap-x-3",
        "has-data-[slot=alert-action]:grid-cols-[0_1fr_auto]",
        "has-[>svg]:has-data-[slot=alert-action]:grid-cols-[1rem_1fr_auto]",
        "has-[>[data-icon]]:has-data-[slot=alert-action]:grid-cols-[1rem_1fr_auto]",
        "[&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
        "[&>[data-icon]]:size-4 [&>[data-icon]]:translate-y-0.5 [&>[data-icon]]:text-current",
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  );
}

export type AlertTitleProps = ComponentPropsWithRef<"div">;

export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

export type AlertDescriptionProps = ComponentPropsWithRef<"div">;

export function AlertDescription({
  className,
  ...props
}: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-sm leading-relaxed [&_p]:leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export type AlertActionProps = ComponentPropsWithRef<"div">;

export function AlertAction({ className, ...props }: AlertActionProps) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-3 row-span-2 row-start-1 self-center justify-self-end pl-3",
        className,
      )}
      {...props}
    />
  );
}
