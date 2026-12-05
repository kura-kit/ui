"use client";

import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";
import { useState } from "react";
import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { CHECKBOX_EXAMPLES } from "@/features/design-docs/data/checkbox-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";

const CHECKBOX_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size",
    type: `"sm" | "default" | "lg"`,
    defaultValue: `"default"`,
    description: "Size presets corresponding to 16px, 18px, and 20px.",
  },
  {
    prop: "checked / defaultChecked",
    type: "boolean",
    defaultValue: "—",
    description: "Controlled or uncontrolled checked state, managed by Base UI and synced to a hidden native form input.",
  },
  {
    prop: "indeterminate",
    type: "boolean",
    defaultValue: "false",
    description: 'Indeterminate state, setting `aria-checked="mixed"` and `data-indeterminate`.',
  },
  {
    prop: "onCheckedChange",
    type: "(checked: boolean, eventDetails) => void",
    defaultValue: "—",
    description: "Callback fired when the checked state changes, receiving the boolean value and Base UI event details.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Validation error state; outputs `aria-invalid` and `data-invalid`, immediately displaying a danger border and outer ring.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables interaction and sets `data-disabled`; automatically dims sibling or wrapping `Label` elements.",
  },
  {
    prop: "render",
    type: "ReactElement | (props, state) => ReactElement",
    defaultValue: "—",
    description: "Base UI polymorphic render prop for replacing the underlying root element.",
  },
];

const GROUP_ITEMS = ["Email notifications", "Desktop alerts", "Weekly digest"] as const;

function IndeterminateDemo() {
  const [checkedList, setCheckedList] = useState<boolean[]>([true, false, false]);
  const allChecked = checkedList.every(Boolean);
  const someChecked = checkedList.some(Boolean) && !allChecked;

  return (
    <div className="flex flex-col gap-2.5">
      <Label className="cursor-pointer gap-2">
        <Checkbox
          checked={allChecked}
          indeterminate={someChecked}
          onCheckedChange={(next) => setCheckedList(checkedList.map(() => next))}
        />
        <span>All notifications</span>
      </Label>
      <div className="flex flex-col gap-2 pl-6">
        {GROUP_ITEMS.map((label, index) => (
          <Label key={label} className="cursor-pointer gap-2 font-normal text-muted-foreground">
            <Checkbox
              checked={checkedList[index] ?? false}
              onCheckedChange={(next) =>
                setCheckedList((prev) =>
                  prev.map((item, idx) => (idx === index ? next : item)),
                )
              }
            />
            <span>{label}</span>
          </Label>
        ))}
      </div>
    </div>
  );
}

export function CheckboxDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={CHECKBOX_EXAMPLES.hero}>
        <div className="flex items-center gap-2.5">
          <Checkbox id="demo-terms" defaultChecked />
          <Label htmlFor="demo-terms" className="cursor-pointer">
            Enable auto-save
          </Label>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/checkbox">
        <div className="flex flex-col gap-4">
          <CodeBlock code={CHECKBOX_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={CHECKBOX_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Provides `sm`, `default`, and `lg` presets with an expanded touch target area."
          >
            <PreviewStage code={CHECKBOX_EXAMPLES.sizes}>
              <div className="flex flex-wrap items-center gap-6">
                <Label className="cursor-pointer gap-2 text-xs">
                  <Checkbox size="sm" defaultChecked />
                  <span>Small</span>
                </Label>
                <Label className="cursor-pointer gap-2">
                  <Checkbox size="default" defaultChecked />
                  <span>Default</span>
                </Label>
                <Label className="cursor-pointer gap-2">
                  <Checkbox size="lg" defaultChecked />
                  <span>Large</span>
                </Label>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="indeterminate"
            title="Indeterminate Parent/Child"
            level={3}
            description="Represent a partially checked state with the `indeterminate` prop."
          >
            <PreviewStage code={CHECKBOX_EXAMPLES.indeterminate}>
              <IndeterminateDemo />
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Validation & Disabled States"
            level={3}
            description="`invalid` immediately displays a danger border and focus ring; `disabled` automatically styles associated labels via `peer` and `data-disabled`."
          >
            <PreviewStage code={CHECKBOX_EXAMPLES.states}>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <Checkbox id="demo-cb-invalid" invalid />
                  <Label htmlFor="demo-cb-invalid" className="cursor-pointer">
                    Accept terms of service
                  </Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Checkbox id="demo-cb-disabled-off" disabled />
                  <Label htmlFor="demo-cb-disabled-off">Disabled unchecked</Label>
                </div>
                <div className="flex items-center gap-2.5">
                  <Checkbox id="demo-cb-disabled-on" disabled defaultChecked />
                  <Label htmlFor="demo-cb-disabled-on">Disabled checked</Label>
                </div>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/checkbox`, forwarding all accessibility and form props from `Checkbox.Root`."
      >
        <ApiTable title="Checkbox" rows={CHECKBOX_API_ROWS} />
      </DocSection>
    </>
  );
}
