"use client";

import { useState, type ReactNode } from "react";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { cn } from "@kura-kit/ui/cn";

export interface PreviewStageProps {
  children: ReactNode;
  /** Preview content alignment: centered by default for components; use `start` for wide card specimens */
  align?: "center" | "start";
  code?: string;
  className?: string;
}

export function PreviewStage({
  children,
  align = "center",
  code,
  className,
}: PreviewStageProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {code ? (
        <div
          className="inline-flex w-fit items-center gap-1"
          role="tablist"
          aria-label="Example view toggle"
        >
          {(
            [
              { value: "preview", label: "Preview" },
              { value: "code", label: "Code" },
            ] as const
          ).map((opt) => {
            const active = tab === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(opt.value)}
                className={cn(
                  "rimglass-interactive rounded-[var(--radius-control)] px-3 py-1 text-xs font-medium",
                  active
                    ? "bg-surface text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {tab === "code" && code ? (
        <CodeBlock code={code} className="min-h-56 sm:min-h-64" />
      ) : (
        <div
          className={cn(
            "surface-raised rounded-[var(--radius-card)] p-6 sm:p-10",
            align === "center" && "flex min-h-56 items-center justify-center sm:min-h-64",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
