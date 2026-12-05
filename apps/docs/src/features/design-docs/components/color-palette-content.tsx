"use client";

import { useEffect, useState } from "react";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import {
  COLOR_TOKEN_GROUPS,
  type ColorTokenMeta,
} from "@/features/design-docs/data/color-tokens";
import { Button } from "@kura-kit/ui/button";
import { cn } from "@kura-kit/ui/cn";
import { toast } from "@kura-kit/ui/toast";

const ALL_TOKENS = COLOR_TOKEN_GROUPS.flatMap((group) =>
  group.tokens.map((item) => item.token),
);

const TOKEN_CONVENTION_CODE = `<div className="bg-surface text-foreground border border-border rounded-[var(--radius-card)] p-4">
  <p className="text-sm font-medium">Primary text uses foreground</p>
  <p className="text-xs text-muted-foreground">Secondary text uses muted-foreground</p>
</div>`;

const CHECKERBOARD_STYLE = {
  backgroundImage:
    "linear-gradient(45deg, var(--surface-muted) 25%, transparent 25%), linear-gradient(-45deg, var(--surface-muted) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--surface-muted) 75%), linear-gradient(-45deg, transparent 75%, var(--surface-muted) 75%)",
  backgroundSize: "12px 12px",
  backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
};

function toHexChannel(value: number): string {
  return value.toString(16).padStart(2, "0").toUpperCase();
}

function resolveAllColorCodes(): Record<string, string> {
  const probe = document.createElement("div");
  probe.style.position = "fixed";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  document.body.appendChild(probe);

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const resolved: Record<string, string> = {};

  for (const token of ALL_TOKENS) {
    probe.style.backgroundColor = `var(${token})`;
    const computed = getComputedStyle(probe).backgroundColor;
    if (!ctx || !computed) {
      resolved[token] = computed || token;
      continue;
    }

    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    const r = data[0] ?? 0;
    const g = data[1] ?? 0;
    const b = data[2] ?? 0;
    const a = data[3] ?? 255;

    const hex = `#${toHexChannel(r)}${toHexChannel(g)}${toHexChannel(b)}`;
    if (a < 255) {
      const percent = Math.round((a / 255) * 100);
      resolved[token] = `${hex} / ${percent}%`;
    } else {
      resolved[token] = hex;
    }
  }

  probe.remove();
  return resolved;
}

function ColorSwatchCard({
  item,
  resolvedCode,
  copied,
  onCopy,
}: {
  item: ColorTokenMeta;
  resolvedCode: string;
  copied: boolean;
  onCopy: (token: string, value: string) => void;
}) {
  const displayName = item.token.replace(/^--/, "");

  return (
    <Button
      variant="outline"
      onClick={() => onCopy(item.token, resolvedCode)}
      title={`Copy color ${resolvedCode}`}
      className="group h-auto! w-full flex-col! items-stretch! justify-start! gap-2! rounded-[var(--radius-card)] p-2! text-left font-normal! whitespace-normal! hover:bg-surface!"
    >
      <div
        style={item.translucent ? CHECKERBOARD_STYLE : undefined}
        className="relative aspect-square w-full overflow-hidden rounded-[calc(var(--radius-card)-4px)] border-[length:var(--hairline)] border-border bg-surface"
      >
        <div
          className="h-full w-full"
          style={{ backgroundColor: `var(${item.token})` }}
        />
        <span
          className={cn(
            "absolute top-2 right-2 inline-flex size-6 items-center justify-center rounded-md border-[length:var(--hairline)] border-border bg-surface/90 text-foreground backdrop-blur-sm transition-opacity",
            copied ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
          aria-hidden="true"
        >
          <span
            className={cn(
              copied
                ? "icon-[material-symbols--check-rounded] text-success-text"
                : "icon-[material-symbols--content-copy-outline-rounded]",
              "size-3.5",
            )}
          />
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-0.5 px-1 pb-0.5">
        <span className="truncate font-mono text-xs font-medium text-foreground">
          {displayName}
        </span>
        <span className="truncate font-mono text-[11px] text-muted-foreground">
          {copied ? "Copied" : resolvedCode}
        </span>
        {item.twClass ? (
          <span className="truncate font-mono text-[10px] text-subtle-foreground">
            {item.twClass}
          </span>
        ) : null}
      </div>
    </Button>
  );
}

export function ColorPaletteContent() {
  const [resolvedMap, setResolvedMap] = useState<Record<string, string>>({});
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      window.requestAnimationFrame(() => {
        setResolvedMap(resolveAllColorCodes());
      });
    };

    update();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", update);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-accent"],
    });
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  const handleCopy = async (token: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedToken(token);
      toast.success(`Copied ${value}`);
      window.setTimeout(() => {
        setCopiedToken((prev) => (prev === token ? null : prev));
      }, 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      <DocSection
        id="conventions"
        title="Naming & Usage Conventions"
        description="Follows paired semantic naming for backgrounds and foregrounds (such as `surface` / `foreground` and `accent` / `on-accent`). Use directly via Tailwind utilities and switch the theme or accent in the sidebar to preview live."
      >
        <CodeBlock code={TOKEN_CONVENTION_CODE} language="tsx" />
      </DocSection>

      {COLOR_TOKEN_GROUPS.map((group) => (
        <DocSection
          key={group.id}
          id={group.id}
          title={group.title}
          description={group.description}
          tag={`${group.tokens.length} tokens`}
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {group.tokens.map((item) => (
              <ColorSwatchCard
                key={item.token}
                item={item}
                resolvedCode={resolvedMap[item.token] ?? item.source}
                copied={copiedToken === item.token}
                onCopy={handleCopy}
              />
            ))}
          </div>
        </DocSection>
      ))}
    </>
  );
}
