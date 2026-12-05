"use client";

import { useState } from "react";
import { DocText } from "@/features/design-docs/components/doc-text";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import { cn } from "@kura-kit/ui/cn";

const SEGMENTS = ["Overview", "Components", "Styles", "Guidelines"] as const;

const ORTHOGONAL_CODE = `import { Button } from "@kura-kit/ui/button";

export function RimGlassOrthogonalDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="rimglass inline-flex h-11 items-center rounded-full px-5 text-sm font-medium">
        rimglass only
      </div>
      <div className="rimglass-rim inline-flex h-11 items-center rounded-full bg-surface-muted px-5 text-sm font-medium">
        rimglass-rim only
      </div>
      <div className="rimglass rimglass-rim inline-flex h-11 items-center rounded-full px-5 text-sm font-medium">
        rimglass + rimglass-rim
      </div>
      <Button variant="glass" size="lg" className="rounded-full">
        Floating Pill Button
      </Button>
    </div>
  );
}`;

const SINGLE_GLASS_CODE = `import { Button } from "@kura-kit/ui/button";

export function SingleGlassPanel() {
  return (
    <div className="rimglass rimglass-rim flex max-w-sm flex-col gap-3.5 rounded-[var(--radius-panel)] p-5">
      <h3 className="text-sm font-semibold text-foreground">Save Settings</h3>
      <p className="text-xs leading-relaxed text-muted-foreground">
        The outer panel applies rimglass and rimglass-rim, while inner controls use solid or transparent variants.
      </p>
      <div className="flex gap-2 pt-1">
        <Button size="sm">Save Changes</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      </div>
    </div>
  );
}`;

const MEDIA_CARD_CODE = `export function MediaCardRimLayering() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {/* With cover art: rimglass on outer shell, rimglass-rim on overlay above image */}
      <div className="rimglass relative aspect-[2/3] w-38 overflow-hidden rounded-[var(--radius-card)]">
        <div className="flex size-full flex-col justify-end bg-surface-muted p-3.5">
          <span className="text-[10px] text-subtle-foreground">Cover Art</span>
          <span className="text-sm font-semibold text-foreground">Layered Rim Highlight</span>
        </div>
        <span
          aria-hidden="true"
          className="rimglass-rim pointer-events-none absolute inset-0 rounded-[calc(var(--radius-card)-1px)]"
        />
      </div>

      {/* Empty placeholder: combine rimglass and rimglass-rim on the outer shell */}
      <div className="rimglass rimglass-rim flex aspect-[2/3] w-32 items-center justify-center rounded-[var(--radius-card)] text-xs text-muted-foreground">
        Empty State
      </div>
    </div>
  );
}`;

export function RimGlassOrthogonalDemo() {
  const [activeSegment, setActiveSegment] = useState<(typeof SEGMENTS)[number]>("Overview");

  return (
    <PreviewStage align="start" code={ORTHOGONAL_CODE}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-5">
          <div className="flex flex-col gap-2">
            <div className="rimglass inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-foreground">
              rimglass only
            </div>
            <span className="text-xs text-muted-foreground">Border + Blur + Outer Shadow</span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="rimglass-rim inline-flex h-11 items-center rounded-full bg-surface-muted px-5 text-sm font-medium text-foreground">
              rimglass-rim only
            </div>
            <span className="text-xs text-muted-foreground">Uniform Inner Top & Bottom Highlight</span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="rimglass rimglass-rim inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-foreground">
              rimglass + rimglass-rim
            </div>
            <span className="text-xs text-muted-foreground">Complete RimGlass Surface</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <Button variant="glass" size="lg" className="rounded-full">
            Floating Pill Button
          </Button>
          <span className="rimglass rimglass-rim rimglass-tint-accent inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-on-accent">
            Sky Blue Glass
          </span>
          <span className="rimglass rimglass-rim rimglass-tint-success inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-on-success">
            Emerald Green Glass
          </span>
          <span className="rimglass rimglass-rim rimglass-tint-warning inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-on-warning">
            Amber Orange Glass
          </span>
          <span className="rimglass rimglass-rim rimglass-tint-danger inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-on-danger">
            Alert Red Glass
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <div className="rimglass rimglass-rim inline-flex h-11 items-center gap-0.5 rounded-full px-1">
            {SEGMENTS.map((seg) => {
              const active = activeSegment === seg;
              return (
                <button
                  key={seg}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveSegment(seg)}
                  className={cn(
                    "rimglass-interactive inline-flex h-9 items-center rounded-full px-4 text-sm font-medium",
                    active
                      ? "bg-brand text-brand-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {seg}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </PreviewStage>
  );
}

export function SingleGlassCompareDemo() {
  return (
    <PreviewStage align="start" code={SINGLE_GLASS_CODE}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <Badge variant="success" className="px-2.5 text-[11px] font-semibold">
              Recommended
            </Badge>
            <Badge variant="secondary" className="px-2.5 text-[11px] text-muted-foreground">
              Single-Layer Glass
            </Badge>
          </div>
          <div className="rimglass rimglass-rim flex flex-1 flex-col gap-3.5 rounded-[var(--radius-panel)] p-5">
            <h3 className="text-sm font-semibold text-foreground">Save Settings</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <DocText text="The outer panel uses `rimglass` and `rimglass-rim`, while the primary action uses `default` and the secondary action uses `ghost`, keeping hierarchy clear and compositing overhead low." />
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              <Button size="sm">Save Changes</Button>
              <Button variant="ghost" size="sm">Cancel</Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <Badge variant="danger" className="px-2.5 text-[11px] font-semibold">
              Avoid
            </Badge>
            <Badge variant="secondary" className="px-2.5 text-[11px] text-muted-foreground">
              Double-Layer Nesting
            </Badge>
          </div>
          <div className="rimglass rimglass-rim flex flex-1 flex-col gap-3.5 rounded-[var(--radius-panel)] p-5">
            <h3 className="text-sm font-semibold text-foreground">Save Settings</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <DocText text='Nesting `variant="glass"` inside a frosted glass container stacks duplicate borders and backdrop blurs, degrading compositing performance.' />
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              <Button variant="glass" size="sm">Save Changes</Button>
              <Button variant="glass" size="sm">Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </PreviewStage>
  );
}

export function MediaCardRimDemo() {
  return (
    <PreviewStage code={MEDIA_CARD_CODE}>
      <div className="flex flex-wrap items-end gap-6">
        <div className="flex flex-col gap-2">
          <div className="rimglass relative aspect-[2/3] w-38 overflow-hidden rounded-[var(--radius-card)]">
            <div className="flex h-full w-full flex-col justify-end bg-surface-muted p-3.5 text-foreground">
              <span className="text-[10px] text-subtle-foreground">Cover Art</span>
              <span className="text-sm font-semibold">Layered Rim Highlight</span>
            </div>
            <span
              aria-hidden="true"
              className="rimglass-rim pointer-events-none absolute inset-0 rounded-[calc(var(--radius-card)-1px)]"
            />
          </div>
          <span className="text-xs text-muted-foreground">
            <DocText text="Outer `rimglass`, top overlay `rimglass-rim`" />
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="rimglass rimglass-rim flex aspect-[2/3] w-32 items-center justify-center rounded-[var(--radius-card)] text-xs text-muted-foreground">
            Empty State
          </div>
          <span className="text-xs text-muted-foreground">
            <DocText text="Both `rimglass` and `rimglass-rim` on outer shell" />
          </span>
        </div>
      </div>
    </PreviewStage>
  );
}
