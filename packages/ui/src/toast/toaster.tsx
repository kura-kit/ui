"use client";

import type { CSSProperties, FocusEvent, PointerEvent, TransitionEvent } from "react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "../cn";
import { ToastCard } from "./toast";
import {
  MAX_VISIBLE_TOASTS,
  toastStore,
  type ToastExitMode,
  type ToastRecord,
} from "./toast-store";

const EMPTY_TOASTS: readonly ToastRecord[] = [];

export function useToasts(): readonly ToastRecord[] {
  return useSyncExternalStore(
    toastStore.subscribe,
    () => toastStore.getState().toasts,
    () => EMPTY_TOASTS,
  );
}

const STACK_PEEK_Y = 11;
const STACK_STEP_SCALE = 0.06;
const STACK_OPACITIES = [1, 0.88, 0.72] as const;
const EXPANDED_GAP = 8;
const DEFAULT_CARD_HEIGHT = 48;
const EXIT_FALLBACK_MS = 340;

interface ToastPose {
  y: number;
  scale: number;
  opacity: number;
}

function getTargetPose(
  depth: number,
  expanded: boolean,
  expandedOffset: number,
  totalExpandedHeight: number,
): ToastPose {
  if (depth >= MAX_VISIBLE_TOASTS) {
    return {
      y: expanded
        ? -(totalExpandedHeight + 18)
        : -(MAX_VISIBLE_TOASTS * STACK_PEEK_Y + 12),
      scale: 0.82,
      opacity: 0,
    };
  }
  if (expanded) {
    return { y: -expandedOffset, scale: 1, opacity: 1 };
  }
  return {
    y: -(depth * STACK_PEEK_Y),
    scale: 1 - depth * STACK_STEP_SCALE,
    opacity: STACK_OPACITIES[depth] ?? 0.72,
  };
}

interface ToastItemProps {
  item: ToastRecord;
  depth: number;
  zIndex: number;
  expanded: boolean;
  paused: boolean;
  isBehind: boolean;
  measuredHeight?: number;
  frontHeight: number;
  expandedOffset: number;
  totalExpandedHeight: number;
  onMeasure: (id: string, height: number) => void;
  onDismiss: (id: string, mode: ToastExitMode) => void;
  onRemove: (id: string) => void;
}

function ToastItem({
  item,
  depth,
  zIndex,
  expanded,
  paused,
  isBehind,
  measuredHeight,
  frontHeight,
  expandedOffset,
  totalExpandedHeight,
  onMeasure,
  onDismiss,
  onRemove,
}: ToastItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(item.duration);
  const startedAtRef = useRef(0);
  const lastDurationRef = useRef(item.duration);
  const lastRevisionRef = useRef(item.revision);

  const isOverflow = !item.closing && depth >= MAX_VISIBLE_TOASTS;
  const isFront = !item.closing && depth === 0;
  const livePose = getTargetPose(depth, expanded, expandedOffset, totalExpandedHeight);

  // Freeze the last visible pose before exit so dismissing doesn't jump to overflow coordinates upon leaving the active queue
  const [frozenPose, setFrozenPose] = useState(livePose);
  if (
    !item.closing &&
    (frozenPose.y !== livePose.y || frozenPose.scale !== livePose.scale)
  ) {
    setFrozenPose(livePose);
  }
  const pose = item.closing ? frozenPose : livePose;

  // Measure the inner [data-toast-inner] natural height so outer height can smoothly expand/collapse on in-place state changes
  useEffect(() => {
    if (item.closing) return;
    const inner = cardRef.current?.querySelector<HTMLElement>("[data-toast-inner]");
    if (!inner) return;
    const report = () => onMeasure(item.id, inner.offsetHeight || DEFAULT_CARD_HEIGHT);
    report();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(report);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [item.closing, item.id, onMeasure]);

  // Background tabs or overflow items may not fire transitionend when closing; use a fallback timer to guarantee unmount
  useEffect(() => {
    if (!item.closing) return;
    const timer = window.setTimeout(() => onRemove(item.id), EXIT_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [item.closing, item.id, onRemove]);

  // Only count down the front-most toast (LIFO); pause timers on lower or queued overflow toasts and resume once exposed
  useEffect(() => {
    if (
      lastDurationRef.current !== item.duration ||
      lastRevisionRef.current !== item.revision
    ) {
      lastDurationRef.current = item.duration;
      lastRevisionRef.current = item.revision;
      remainingRef.current = item.duration;
    }
    const pauseTimer = () => {
      if (startedAtRef.current > 0) {
        remainingRef.current = Math.max(
          0,
          remainingRef.current - (Date.now() - startedAtRef.current),
        );
        startedAtRef.current = 0;
      }
    };
    if (item.closing || !isFront || paused || !Number.isFinite(item.duration)) {
      pauseTimer();
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(
      () => onDismiss(item.id, "down"),
      remainingRef.current,
    );
    return () => {
      window.clearTimeout(timer);
      pauseTimer();
    };
  }, [
    isFront,
    item.closing,
    item.duration,
    item.id,
    item.revision,
    item.variant,
    onDismiss,
    paused,
  ]);

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (
      item.closing &&
      event.target === event.currentTarget &&
      event.propertyName === "opacity"
    ) {
      onRemove(item.id);
    }
  };

  const exitMode: ToastExitMode = expanded ? "back" : "down";
  const handleAction = item.action
    ? {
        label: item.action.label,
        onClick: () => {
          const beforeRevision = item.revision;
          item.action?.onClick(item.id);
          const updated = toastStore
            .getState()
            .toasts.find((entry) => entry.id === item.id);
          // Keep the toast open in its new state if the action callback updated it in place; otherwise dismiss automatically
          if (!updated || updated.revision === beforeRevision) {
            onDismiss(item.id, exitMode);
          }
        },
      }
    : undefined;

  const cssVars = {
    zIndex,
    height: isBehind ? frontHeight : measuredHeight,
    "--toast-y": `${pose.y}px`,
    "--toast-scale": String(pose.scale),
    "--toast-opacity": String(pose.opacity),
    "--toast-enter-y": isFront ? "36px" : `${pose.y - 16}px`,
    "--toast-enter-scale": isFront ? "0.91" : String(Math.max(0.75, pose.scale - 0.05)),
  } as CSSProperties;

  const previousContent =
    item.revision > 0 && item.prevTitle !== undefined
      ? {
          variant: item.prevVariant,
          title: item.prevTitle,
          description: item.prevDescription,
        }
      : undefined;

  return (
    <ToastCard
      ref={cardRef}
      data-live=""
      data-front={isFront ? "" : undefined}
      data-expanded={expanded ? "" : undefined}
      data-behind={isBehind ? "" : undefined}
      data-overflow={isOverflow ? "" : undefined}
      data-ending={item.closing ? item.exitMode : undefined}
      aria-hidden={isOverflow || undefined}
      contentHidden={isBehind}
      morphKey={isBehind ? 0 : item.revision}
      previousContent={previousContent}
      style={cssVars}
      variant={item.variant}
      title={item.title}
      description={item.description}
      icon={item.icon}
      action={handleAction}
      dismissible={item.dismissible}
      onDismiss={() => onDismiss(item.id, exitMode)}
      onTransitionEnd={handleTransitionEnd}
      className={cn(
        "absolute right-0 bottom-0 left-0 mx-auto origin-top",
        item.closing || isOverflow ? "pointer-events-none" : "pointer-events-auto",
      )}
    />
  );
}

export interface ToasterProps {
  ariaLabel?: string;
}

export function Toaster({ ariaLabel = "Notifications" }: ToasterProps = {}) {
  const toasts = useToasts();
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [lockedHeight, setLockedHeight] = useState(0);
  const [heights, setHeights] = useState<Record<string, number>>({});

  const handleMeasure = useCallback((id: string, height: number) => {
    setHeights((prev) => (prev[id] === height ? prev : { ...prev, [id]: height }));
  }, []);

  const handleDismiss = useCallback((id: string, mode: ToastExitMode) => {
    toastStore.getState().dismiss(id, mode);
  }, []);

  const handleRemove = useCallback((id: string) => {
    toastStore.getState().remove(id);
    if (toastStore.getState().toasts.length === 0) {
      setPointerInside(false);
      setFocusInside(false);
      setExpanded(false);
      setLockedHeight(0);
    }
  }, []);

  const activeToasts = toasts.filter((item) => !item.closing).reverse();
  const depthMap = new Map<string, number>();
  activeToasts.forEach((item, index) => depthMap.set(item.id, index));

  const paused = pointerInside || focusInside;
  const isExpanded = expanded || (paused && activeToasts.length > 1);
  const visibleActive = activeToasts.slice(0, MAX_VISIBLE_TOASTS);
  const expandedOffsets = new Map<string, number>();
  let cumulative = 0;
  for (const item of visibleActive) {
    expandedOffsets.set(item.id, cumulative);
    cumulative += (heights[item.id] ?? DEFAULT_CARD_HEIGHT) + EXPANDED_GAP;
  }
  const totalExpandedHeight = Math.max(0, cumulative - EXPANDED_GAP);
  const frontHeight = visibleActive[0]
    ? (heights[visibleActive[0].id] ?? DEFAULT_CARD_HEIGHT)
    : DEFAULT_CARD_HEIGHT;
  const stackedHeight =
    frontHeight + Math.max(0, visibleActive.length - 1) * STACK_PEEK_Y;

  // Keep the hit-area height from shrinking abruptly while expanded so consecutive dismiss clicks don't pull the target out from under the cursor
  if (isExpanded && totalExpandedHeight > lockedHeight) {
    setLockedHeight(totalExpandedHeight);
  }

  const renderedToasts = toasts.filter((item) => {
    if (item.closing) return true;
    const depth = depthMap.get(item.id);
    return depth !== undefined && depth <= MAX_VISIBLE_TOASTS;
  });

  if (renderedToasts.length === 0) return null;

  const newestActiveIndex = renderedToasts.reduce(
    (last, item, index) => (item.closing ? last : index),
    -1,
  );

  const handlePointerEnter = () => {
    setPointerInside(true);
    if (activeToasts.length > 1) {
      setExpanded(true);
      setLockedHeight((prev) => Math.max(prev, totalExpandedHeight));
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    setPointerInside(false);
    setLockedHeight(0);
    const stillFocused =
      focusInside && event.currentTarget.contains(document.activeElement);
    if (!stillFocused) {
      setFocusInside(false);
      setExpanded(false);
    }
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) {
      return;
    }
    setFocusInside(true);
    if (activeToasts.length > 1) setExpanded(true);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setFocusInside(false);
    if (!pointerInside) {
      setExpanded(false);
      setLockedHeight(0);
    }
  };

  const containerHeight = isExpanded
    ? Math.max(totalExpandedHeight, lockedHeight)
    : stackedHeight;

  return (
    <section
      aria-label={ariaLabel}
      className="pointer-events-none fixed inset-x-0 bottom-[max(24px,calc(env(safe-area-inset-bottom,0px)+16px))] z-50 flex justify-center px-4"
    >
      <div
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={{ height: containerHeight }}
        className="pointer-events-auto relative w-full max-w-sm transition-[height] duration-380 ease-(--ease-spring) motion-reduce:transition-none"
      >
        {renderedToasts.map((item, stackIndex) => {
          const depth = depthMap.get(item.id) ?? MAX_VISIBLE_TOASTS;
          const isBehind = !isExpanded && stackIndex < newestActiveIndex;
          const zIndex = item.closing && item.exitMode === "back" ? 1 : 10 + stackIndex * 5;
          return (
            <ToastItem
              key={item.id}
              item={item}
              depth={depth}
              zIndex={zIndex}
              expanded={isExpanded}
              paused={paused}
              isBehind={isBehind}
              measuredHeight={heights[item.id]}
              frontHeight={frontHeight}
              expandedOffset={expandedOffsets.get(item.id) ?? 0}
              totalExpandedHeight={totalExpandedHeight}
              onMeasure={handleMeasure}
              onDismiss={handleDismiss}
              onRemove={handleRemove}
            />
          );
        })}
      </div>
    </section>
  );
}
