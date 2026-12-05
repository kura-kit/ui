"use client";

import { cn } from "@kura-kit/ui/cn";
import { useEffect, useRef, useState } from "react";

export interface TocItem {
  id: string;
  label: string;
  level?: 2 | 3;
}

export interface DocTocProps {
  items: readonly TocItem[];
}

export function DocToc({ items }: DocTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [indicator, setIndicator] = useState<{
    y: number;
    height: number;
    animated: boolean;
  } | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      const offset = 112;
      let current = elements[0]?.id ?? "";
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  useEffect(() => {
    const target = activeId ? itemRefs.current[activeId] : null;
    if (!target) return;
    const frame = window.requestAnimationFrame(() => {
      setIndicator((prev) => ({
        y: target.offsetTop,
        height: target.offsetHeight,
        animated: prev !== null,
      }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeId]);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label="On this page"
      className="rimglass rimglass-rim sticky top-5 my-5 mr-4 hidden max-h-[calc(100vh-2.5rem)] w-52 shrink-0 flex-col overflow-y-auto rounded-[var(--radius-panel)] p-2.5 xl:flex lg:mr-6"
    >
      <ul className="relative flex flex-col gap-0.5 text-xs">
        <span
          aria-hidden="true"
          style={
            indicator
              ? {
                  transform: `translate3d(0, ${indicator.y}px, 0)`,
                  height: `${indicator.height}px`,
                }
              : undefined
          }
          className={cn(
            "pointer-events-none absolute top-0 right-0 left-0 rounded-[var(--radius-control)] bg-foreground/[0.08]",
            indicator ? "opacity-100" : "opacity-0",
            indicator?.animated &&
              "transition-[transform,height,opacity] duration-280 ease-(--ease-spring) motion-reduce:transition-none",
          )}
        />

        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                ref={(node) => {
                  itemRefs.current[item.id] = node;
                }}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative z-10 block rounded-[var(--radius-control)] py-1.5 pr-2.5 transition-colors duration-150",
                  item.level === 3 ? "pl-5" : "pl-2.5",
                  isActive
                    ? cn(
                        "font-medium text-foreground",
                        !indicator && "bg-foreground/[0.08]",
                      )
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
