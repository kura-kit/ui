"use client";

import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { PROGRESS_EXAMPLES } from "@/features/design-docs/data/progress-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
import { Progress, ProgressLabel, ProgressValue } from "@kura-kit/ui/progress";
import { useState } from "react";

const PROGRESS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "value",
    type: "number | null",
    defaultValue: "null",
    description:
      "Current progress value; passing a number (`0 ~ 100`) shows determinate progress, while passing `null` automatically enters the indeterminate state (`data-indeterminate`).",
  },
  {
    prop: "indeterminateVariant",
    type: '"linear" | "trickle"',
    defaultValue: '"linear"',
    description:
      "Indeterminate animation variant: `linear` sweeps continuously in two alternating segments; `trickle` advances quickly at first and smoothly decelerates toward completion.",
  },
  {
    prop: "size",
    type: '"xs" | "sm" | "default" | "lg"',
    defaultValue: '"default"',
    description: "Track thickness presets corresponding to 2px, 4px, 6px, and 10px.",
  },
  {
    prop: "min / max",
    type: "number",
    defaultValue: "0 / 100",
    description: "Minimum and maximum bounds forwarded to Base UI `Progress.Root`, automatically computing percentages and `aria-valuenow`.",
  },
  {
    prop: "ProgressLabel / ProgressValue",
    type: "ReactComponent",
    defaultValue: "—",
    description: "Optional subcomponents passed as children of `Progress` to automatically render a title and localized percentage above the track.",
  },
];

function TrickleDemo() {
  const [runId, setRunId] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress
        key={runId}
        value={done ? 100 : null}
        indeterminateVariant="trickle"
      >
        <ProgressLabel>{done ? "Loaded" : "Navigating..."}</ProgressLabel>
      </Progress>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="xs"
          onClick={() => {
            setDone(false);
            setRunId((n) => n + 1);
          }}
        >
          Replay
        </Button>
        <Button size="xs" onClick={() => setDone(true)}>
          Mark Complete
        </Button>
      </div>
    </div>
  );
}

export function ProgressDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={PROGRESS_EXAMPLES.hero}>
        <Progress value={62} className="max-w-sm">
          <ProgressLabel>Syncing data</ProgressLabel>
          <ProgressValue />
        </Progress>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/progress">
        <div className="flex flex-col gap-4">
          <CodeBlock code={PROGRESS_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={PROGRESS_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Offers four thickness presets: `xs` (2px), `sm` (4px), `default` (6px), and `lg` (10px)."
          >
            <PreviewStage code={PROGRESS_EXAMPLES.sizes}>
              <div className="flex w-full max-w-sm flex-col gap-4">
                <Progress value={72} size="xs" aria-label="Extra small progress bar" />
                <Progress value={72} size="sm" aria-label="Small progress bar" />
                <Progress value={72} size="default" aria-label="Default progress bar" />
                <Progress value={72} size="lg" aria-label="Large progress bar" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="indeterminate-linear"
            title="Indeterminate: Linear Sweep (linear)"
            level={3}
            description="Passing `value={null}` defaults to the `linear` dual-segment looping sweep animation."
          >
            <PreviewStage code={PROGRESS_EXAMPLES.linear}>
              <Progress
                value={null}
                indeterminateVariant="linear"
                className="max-w-sm"
              >
                <ProgressLabel>Searching resources</ProgressLabel>
              </Progress>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="indeterminate-trickle"
            title="Indeterminate: Trickle Ease (trickle)"
            level={3}
            description='Setting `indeterminateVariant="trickle"` advances quickly out of the gate and smoothly decelerates toward the end until `value={100}` completes it.'
          >
            <PreviewStage code={PROGRESS_EXAMPLES.trickle}>
              <TrickleDemo />
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description={'Built on `@base-ui/react/progress`, automatically maintaining `role="progressbar"` along with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`.'}
      >
        <ApiTable title="Progress" rows={PROGRESS_API_ROWS} />
      </DocSection>
    </>
  );
}
