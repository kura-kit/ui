"use client";

import { cn } from "@kura-kit/ui/cn";
import { Progress } from "@kura-kit/ui/progress";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type BarPhase = "idle" | "loading" | "finishing" | "fading";

export function TopProgressBar() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<BarPhase>("idle");
  const [runId, setRunId] = useState(0);
  const phaseRef = useRef<BarPhase>("idle");
  const prevPathRef = useRef(pathname);
  const finishTimerRef = useRef<number | undefined>(undefined);
  const safetyTimerRef = useRef<number | undefined>(undefined);

  const updatePhase = (next: BarPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    const clearTimers = () => {
      if (finishTimerRef.current !== undefined) {
        window.clearTimeout(finishTimerRef.current);
        finishTimerRef.current = undefined;
      }
      if (safetyTimerRef.current !== undefined) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = undefined;
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      clearTimers();
      setRunId((n) => n + 1);
      updatePhase("loading");
      safetyTimerRef.current = window.setTimeout(() => {
        updatePhase("idle");
      }, 10000);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (phaseRef.current === "loading") {
      if (safetyTimerRef.current !== undefined) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = undefined;
      }
      const frame = window.requestAnimationFrame(() => {
        updatePhase("finishing");
        finishTimerRef.current = window.setTimeout(() => {
          updatePhase("fading");
          finishTimerRef.current = window.setTimeout(() => {
            updatePhase("idle");
          }, 200);
        }, 240);
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [pathname]);

  if (phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 transition-opacity duration-200 motion-reduce:transition-none",
        phase === "fading" ? "opacity-0" : "opacity-100",
      )}
    >
      <Progress
        key={runId}
        value={phase === "loading" ? null : 100}
        size="xs"
        indeterminateVariant="trickle"
        aria-label="Page loading progress"
        trackClassName="rounded-none bg-transparent"
        indicatorClassName="rounded-none"
      />
    </div>
  );
}
