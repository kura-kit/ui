"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";

export type ProgressSize = "xs" | "sm" | "default" | "lg";
export type ProgressIndeterminateVariant = "linear" | "trickle";

const TRACK_SIZE_CLASSES: Record<ProgressSize, string> = {
  xs: "h-0.5",
  sm: "h-1",
  default: "h-1.5",
  lg: "h-2.5",
};

const TRICKLE_DURATION_MS = 30000;
const TRICKLE_FINISH_MS = 240;

export interface ProgressProps
  extends Omit<ProgressPrimitive.Root.Props, "className" | "value"> {
  /** Current progress value; pass `null` to enter the indeterminate state */
  value?: number | null;
  size?: ProgressSize;
  /** Indeterminate animation style: `linear` (dual-segment horizontal loop) or `trickle` (fast-start, asymptotic deceleration) */
  indeterminateVariant?: ProgressIndeterminateVariant;
  trackClassName?: string;
  indicatorClassName?: string;
  className?: string;
}

export function Progress({
  value = null,
  size = "default",
  indeterminateVariant = "linear",
  trackClassName,
  indicatorClassName,
  className,
  children,
  ...props
}: ProgressProps) {
  const isIndeterminate = value === null;
  const indicatorRef = useRef<HTMLDivElement>(null);
  const trickleAnimRef = useRef<Animation | null>(null);
  const finishAnimRef = useRef<Animation | null>(null);

  useLayoutEffect(() => {
    const el = indicatorRef.current;
    if (!el || typeof el.animate !== "function") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isIndeterminate && indeterminateVariant === "trickle") {
      finishAnimRef.current?.cancel();
      finishAnimRef.current = null;
      trickleAnimRef.current?.cancel();

      if (reducedMotion) {
        trickleAnimRef.current = null;
        return;
      }

      trickleAnimRef.current = el.animate(
        [{ transform: "translateX(-98%)" }, { transform: "translateX(-4%)" }],
        {
          duration: TRICKLE_DURATION_MS,
          easing: "cubic-bezier(0.04, 0.86, 0.16, 1)",
          fill: "forwards",
        },
      );
      return;
    }

    const activeTrickle = trickleAnimRef.current;
    if (activeTrickle) {
      // Capture the live on-screen transform before canceling the trickle animation, then animate smoothly to completion
      const liveTransform = window.getComputedStyle(el).transform;
      activeTrickle.cancel();
      trickleAnimRef.current = null;

      if (!reducedMotion && liveTransform && liveTransform !== "none") {
        finishAnimRef.current?.cancel();
        finishAnimRef.current = el.animate(
          [{ transform: liveTransform }, { transform: "translateX(0%)" }],
          {
            duration: TRICKLE_FINISH_MS,
            easing: "cubic-bezier(0.32, 0.72, 0, 1)",
          },
        );
      }
    }
  }, [isIndeterminate, indeterminateVariant]);

  useLayoutEffect(
    () => () => {
      trickleAnimRef.current?.cancel();
      finishAnimRef.current?.cancel();
    },
    [],
  );

  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      data-size={size}
      data-indeterminate-variant={isIndeterminate ? indeterminateVariant : undefined}
      className={cn("flex w-full flex-wrap items-baseline gap-2", className)}
      {...props}
    >
      {children}
      <ProgressTrack
        size={size}
        indeterminateVariant={isIndeterminate ? indeterminateVariant : undefined}
        className={trackClassName}
      >
        <ProgressIndicator ref={indicatorRef} className={indicatorClassName} />
        {isIndeterminate && indeterminateVariant === "linear" ? (
          <span
            aria-hidden="true"
            data-slot="progress-indicator-secondary"
            className={cn("h-full rounded-full bg-accent", indicatorClassName)}
          />
        ) : null}
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

export interface ProgressTrackProps
  extends Omit<ProgressPrimitive.Track.Props, "className"> {
  size?: ProgressSize;
  indeterminateVariant?: ProgressIndeterminateVariant;
  className?: string;
}

export function ProgressTrack({
  size = "default",
  indeterminateVariant,
  className,
  ...props
}: ProgressTrackProps) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      data-indeterminate-variant={indeterminateVariant}
      className={cn(
        "relative w-full overflow-hidden rounded-full bg-foreground/[0.08]",
        TRACK_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export interface ProgressIndicatorProps
  extends Omit<ProgressPrimitive.Indicator.Props, "className"> {
  className?: string;
}

export function ProgressIndicator({
  className,
  ...props
}: ProgressIndicatorProps) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full rounded-full bg-accent transition-[width] duration-320 ease-(--ease-spring) motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export interface ProgressLabelProps
  extends Omit<ProgressPrimitive.Label.Props, "className"> {
  className?: string;
}

export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("text-sm leading-5 font-medium text-foreground", className)}
      {...props}
    />
  );
}

export interface ProgressValueProps
  extends Omit<ProgressPrimitive.Value.Props, "className"> {
  className?: string;
}

export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto font-mono text-xs leading-4 text-muted-foreground tabular-nums",
        className,
      )}
      {...props}
    />
  );
}
