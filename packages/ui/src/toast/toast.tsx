import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../cn";
import { Spinner } from "../spinner";

export type ToastVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "loading";

export interface ToastAction {
  label: string;
  onClick: (id?: string) => void;
}

export interface ToastCardProps
  extends Omit<ComponentPropsWithRef<"div">, "title"> {
  variant?: ToastVariant;
  title: ReactNode;
  description?: ReactNode;
  previousContent?: {
    variant?: ToastVariant;
    title: ReactNode;
    description?: ReactNode;
  };
  icon?: ReactNode;
  action?: ToastAction;
  dismissible?: boolean;
  dismissLabel?: string;
  onDismiss?: () => void;
  /** Hide inner icon and copy when collapsed behind the front toast to prevent bleed-through onto the foreground glass text */
  contentHidden?: boolean;
  /** In-place update revision number; incrementing triggers CSS-only icon and copy morph transitions */
  morphKey?: number;
}

const SURFACE_CLASSES: Record<ToastVariant, string> = {
  default: "rimglass rimglass-rim text-foreground",
  loading: "rimglass rimglass-rim text-foreground",
  success: "rimglass rimglass-rim rimglass-tint-success text-on-success",
  warning: "rimglass rimglass-rim rimglass-tint-warning text-on-warning",
  danger: "rimglass rimglass-rim rimglass-tint-danger text-on-danger",
  info: "rimglass rimglass-rim rimglass-tint-info text-on-info",
};

function isTintedVariant(variant: ToastVariant): boolean {
  return (
    variant === "success" ||
    variant === "warning" ||
    variant === "danger" ||
    variant === "info"
  );
}

// Built-in lightweight geometric SVGs: share the 18px box, r=7.5 radius, and 1.75 stroke width with Spinner for seamless in-place transitions
function VariantIcon({ variant }: { variant: ToastVariant }) {
  if (variant === "default") return null;
  if (variant === "loading") {
    return <Spinner aria-hidden="true" className="opacity-95" />;
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px] shrink-0 opacity-95"
    >
      {variant === "success" ? (
        <>
          <circle cx="10" cy="10" r="7.5" />
          <path d="m7 10.2 2.1 2.1L13.4 8" />
        </>
      ) : variant === "warning" ? (
        <>
          <path d="M8.85 3.6a1.3 1.3 0 0 1 2.3 0l6.1 10.7A1.3 1.3 0 0 1 16.1 16.2H3.9a1.3 1.3 0 0 1-1.15-1.9l6.1-10.7Z" />
          <path d="M10 7.6v3.4" />
          <circle cx="10" cy="13.5" r="0.6" fill="currentColor" stroke="none" />
        </>
      ) : variant === "danger" ? (
        <>
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 6.5v4.1" />
          <circle cx="10" cy="13.4" r="0.65" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 9.4v4.1" />
          <circle cx="10" cy="6.7" r="0.65" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

export function ToastCard({
  variant = "default",
  title,
  description,
  previousContent,
  icon,
  action,
  dismissible = false,
  dismissLabel = "Dismiss notification",
  onDismiss,
  contentHidden = false,
  morphKey = 0,
  className,
  ...props
}: ToastCardProps) {
  const tinted = isTintedVariant(variant);
  const assertive = variant === "danger" || variant === "warning";
  const hasLeading = icon !== undefined ? Boolean(icon) : variant !== "default";
  const morphing = morphKey > 0;
  const prevVariant = previousContent?.variant;
  const hasPrevIcon =
    morphing && icon === undefined && prevVariant !== undefined && prevVariant !== "default";
  const pulseSlot = morphing ? (morphKey % 2 === 1 ? "odd" : "even") : undefined;
  const descClass = cn(
    "text-xs leading-relaxed",
    tinted ? "opacity-85" : "text-muted-foreground",
  );

  const inlineBtnClass = cn(
    "rimglass-interactive inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] text-xs font-medium",
    tinted
      ? "text-current hover:bg-white/15 focus-visible:outline-white"
      : "text-foreground hover:bg-foreground/[0.07]",
  );

  return (
    <div
      data-slot="toast"
      data-variant={variant}
      data-pulse={pulseSlot}
      role={assertive ? "alert" : "status"}
      aria-live={assertive ? "assertive" : "polite"}
      aria-atomic="true"
      className={cn(
        SURFACE_CLASSES[variant],
        "w-full max-w-sm overflow-hidden rounded-card select-none",
        className,
      )}
      {...props}
    >
      {/* Dedicated inner wrapper carries natural height so it remains accurately measurable while outer height transitions */}
      <div
        data-toast-inner=""
        className="flex min-h-12 w-full items-center justify-between gap-3 py-2.5 pr-2.5 pl-3.5"
      >
        <div
          className={cn(
            "flex min-w-0 flex-1 items-start gap-2.5 transition-opacity duration-200 motion-reduce:transition-none",
            contentHidden && "opacity-0",
          )}
        >
          {hasLeading || hasPrevIcon ? (
            <span className="relative inline-flex h-5 w-[18px] shrink-0 items-center justify-center">
              {hasPrevIcon ? (
                <span
                  key={`prev-icon-${morphKey}`}
                  aria-hidden="true"
                  data-toast-morph="copy-out"
                  className="pointer-events-none absolute inset-0 inline-flex items-center justify-center"
                >
                  <VariantIcon variant={prevVariant} />
                </span>
              ) : null}
              {hasLeading ? (
                <span
                  key={morphing ? `icon-${morphKey}` : "icon"}
                  data-toast-icon=""
                  data-toast-morph={morphing ? "copy-in" : undefined}
                  className="inline-flex items-center justify-center"
                >
                  {icon !== undefined ? icon : <VariantIcon variant={variant} />}
                </span>
              ) : null}
            </span>
          ) : null}
          <div className="relative min-w-0 flex-1">
            {morphing && previousContent ? (
              <div
                key={`prev-${morphKey}`}
                aria-hidden="true"
                data-toast-morph="copy-out"
                className="pointer-events-none absolute inset-x-0 top-0 flex flex-col gap-0.5"
              >
                <div className="text-sm leading-5 font-medium">
                  {previousContent.title}
                </div>
                {previousContent.description ? (
                  <div className={descClass}>{previousContent.description}</div>
                ) : null}
              </div>
            ) : null}
            <div
              key={morphing ? `copy-${morphKey}` : "copy"}
              data-toast-copy=""
              data-toast-morph={morphing ? "copy-in" : undefined}
              className="flex flex-col gap-0.5"
            >
              <div className="text-sm leading-5 font-medium">{title}</div>
              {description ? <div className={descClass}>{description}</div> : null}
            </div>
          </div>
        </div>

        {action || (dismissible && onDismiss) ? (
          <div
            className={cn(
              "flex shrink-0 items-center gap-1 transition-opacity duration-200 motion-reduce:transition-none",
              contentHidden && "opacity-0",
            )}
          >
            {action ? (
              <button
                type="button"
                data-toast-morph={morphing ? "action" : undefined}
                onClick={() => action.onClick()}
                className={cn(inlineBtnClass, "h-7 px-2.5")}
              >
                {action.label}
              </button>
            ) : null}
            {dismissible && onDismiss ? (
              <button
                type="button"
                data-toast-morph={morphing ? "action" : undefined}
                aria-label={dismissLabel}
                onClick={onDismiss}
                className={cn(inlineBtnClass, "size-7 opacity-75 hover:opacity-100")}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  className="size-3.5"
                >
                  <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
                </svg>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
