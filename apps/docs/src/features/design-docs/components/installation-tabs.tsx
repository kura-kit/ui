"use client";

import Link from "next/link";
import { useState } from "react";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocText } from "@/features/design-docs/components/doc-text";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { cn } from "@kura-kit/ui/cn";

export interface InstallationTabsProps {
  /** External runtime dependencies required when copying source manually; defaults to "@base-ui/react tailwind-merge" */
  dependencies?: string;
  sources: readonly ComponentSourceFile[];
}

export function InstallationTabs({
  dependencies = "@base-ui/react tailwind-merge",
  sources,
}: InstallationTabsProps) {
  const [tab, setTab] = useState<"package" | "manual">("package");

  return (
    <div className="flex flex-col gap-3">
      <div
        className="inline-flex w-fit items-center gap-1"
        role="tablist"
        aria-label="Installation method"
      >
        {(
          [
            { value: "package", label: "Package" },
            { value: "manual", label: "Manual" },
          ] as const
        ).map((item) => {
          const active = tab === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.value)}
              className={cn(
                "rimglass-interactive rounded-[var(--radius-control)] px-3 py-1 text-xs font-medium",
                active
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === "package" ? (
        <div className="flex flex-col gap-2.5">
          <CodeBlock code="pnpm add @kura-kit/ui" language="bash" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            <DocText text="For first-time setup, make sure `@kura-kit/ui/styles.css` is imported in your global stylesheet. See the" />{" "}
            <Link
              href="/usage"
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent-text"
            >
              Usage Guide
            </Link>
            .
          </p>
        </div>
      ) : (
        <ol className="relative ml-3 mt-1 flex flex-col gap-6 border-l border-border pl-6">
          <li className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                1
              </span>
              <p className="text-sm font-medium text-foreground">Install dependencies</p>
            </div>
            <CodeBlock code={`pnpm add ${dependencies}`} language="bash" />
          </li>

          <li className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                2
              </span>
              <p className="text-sm font-medium text-foreground">
                Copy the following code into your project components directory
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {sources.map((file) => (
                <CodeBlock
                  key={file.path}
                  title={file.path}
                  code={file.code}
                  language="tsx"
                  collapsible
                />
              ))}
            </div>
          </li>

          <li className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                3
              </span>
              <p className="text-sm font-medium text-foreground">
                Update the import paths to match your project structure.
              </p>
            </div>
          </li>
        </ol>
      )}
    </div>
  );
}
