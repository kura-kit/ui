"use client";

import { Label } from "@kura-kit/ui/label";
import { Switch } from "@kura-kit/ui/switch";
import { useState } from "react";
import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { SWITCH_EXAMPLES } from "@/features/design-docs/data/switch-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";

const SWITCH_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size",
    type: `"sm" | "default" | "lg"`,
    defaultValue: `"default"`,
    description: "Size presets corresponding to 20×36px, 24×44px, and 28×52px.",
  },
  {
    prop: "checked / defaultChecked",
    type: "boolean",
    defaultValue: "—",
    description: "Controlled or uncontrolled switch state, managed by Base UI with hidden native form input synchronization.",
  },
  {
    prop: "onCheckedChange",
    type: "(checked: boolean, eventDetails) => void",
    defaultValue: "—",
    description: "Callback invoked when the switch toggles, receiving the new boolean value and Base UI event details.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Validation error state; outputs `aria-invalid` and `data-invalid` and immediately displays a danger border and outer focus ring.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables interaction and outputs `data-disabled`, automatically dimming sibling or parent `Label` elements.",
  },
  {
    prop: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Read-only state; retains keyboard focus while preventing state toggles.",
  },
  {
    prop: "render",
    type: "ReactElement | (props, state) => ReactElement",
    defaultValue: "—",
    description: "Base UI polymorphic render prop for replacing the underlying interactive element.",
  },
];

function ControlledSwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border p-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="demo-auto-sync" className="cursor-pointer">
          Background Auto-Sync
        </Label>
        <span className="text-xs text-muted-foreground">
          Status: {enabled ? "Enabled" : "Disabled"}
        </span>
      </div>
      <Switch
        id="demo-auto-sync"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
    </div>
  );
}

export function SwitchDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={SWITCH_EXAMPLES.hero}>
        <div className="flex items-center gap-2.5">
          <Switch id="demo-airplane-mode" defaultChecked />
          <Label htmlFor="demo-airplane-mode" className="cursor-pointer">
            Airplane Mode
          </Label>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/switch">
        <div className="flex flex-col gap-4">
          <CodeBlock code={SWITCH_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={SWITCH_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Provides `sm`, `default`, and `lg` presets with smooth thumb travel and subtle press-stretch feedback."
          >
            <PreviewStage code={SWITCH_EXAMPLES.sizes}>
              <div className="flex flex-wrap items-center gap-6">
                <Label className="cursor-pointer gap-2 text-xs">
                  <Switch size="sm" defaultChecked />
                  <span>Small</span>
                </Label>
                <Label className="cursor-pointer gap-2">
                  <Switch size="default" defaultChecked />
                  <span>Default</span>
                </Label>
                <Label className="cursor-pointer gap-2">
                  <Switch size="lg" defaultChecked />
                  <span>Large</span>
                </Label>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="controlled"
            title="Controlled Setting Card"
            level={3}
            description="Synchronize controlled state using `checked` and `onCheckedChange`."
          >
            <PreviewStage code={SWITCH_EXAMPLES.controlled}>
              <ControlledSwitchDemo />
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Invalid & Disabled"
            level={3}
            description="`invalid` immediately displays a danger border and outer glow; automatically syncs disabled appearance with sibling or nested `Label` elements."
          >
            <PreviewStage code={SWITCH_EXAMPLES.states}>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <Switch id="demo-switch-invalid" invalid />
                  <Label htmlFor="demo-switch-invalid" className="cursor-pointer">
                    Invalid
                  </Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Switch id="demo-switch-disabled-off" disabled />
                  <Label htmlFor="demo-switch-disabled-off">Disabled (Off)</Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Switch id="demo-switch-disabled-on" disabled defaultChecked />
                  <Label htmlFor="demo-switch-disabled-on">Disabled (On)</Label>
                </div>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/switch` and forwards all `Switch.Root` attributes."
      >
        <ApiTable title="Switch" rows={SWITCH_API_ROWS} />
      </DocSection>
    </>
  );
}
