"use client";

import { Label } from "@kura-kit/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";
import { Switch } from "@kura-kit/ui/switch";
import { useState } from "react";
import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  SELECT_CONTENT_API_ROWS,
  SELECT_ROOT_API_ROWS,
  SELECT_TRIGGER_API_ROWS,
} from "@/features/design-docs/data/select-api";
import { SELECT_EXAMPLES } from "@/features/design-docs/data/select-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";

const FRAMEWORKS = {
  nextjs: "Next.js",
  astro: "Astro",
  remix: "React Router",
  vite: "Vite",
} as const;

const DENSITY_ITEMS = {
  compact: "Compact View",
  comfortable: "Standard View",
  spacious: "Spacious View",
} as const;

const TIMEZONES = {
  shanghai: "China Standard Time (UTC+8)",
  singapore: "Singapore Time (UTC+8)",
  tokyo: "Japan Standard Time (UTC+9)",
  london: "Greenwich Mean Time (UTC+0)",
  berlin: "Central European Time (UTC+1)",
  new_york: "Eastern Time (UTC-5)",
  los_angeles: "Pacific Time (UTC-8)",
} as const;

const FONTS = {
  sans: "Sans-serif (Sans)",
  serif: "Serif (Serif)",
  mono: "Monospace (Mono)",
} as const;

function AlignItemDemo() {
  const [alignItem, setAlignItem] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <Select items={FONTS} defaultValue="sans">
        <SelectTrigger className="w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={alignItem}>
          <SelectItem value="sans">Sans-serif (Sans)</SelectItem>
          <SelectItem value="serif">Serif (Serif)</SelectItem>
          <SelectItem value="mono">Monospace (Mono)</SelectItem>
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <Switch
          id="demo-align-item-toggle"
          size="sm"
          checked={alignItem}
          onCheckedChange={setAlignItem}
        />
        <Label
          htmlFor="demo-align-item-toggle"
          className="cursor-pointer text-xs text-muted-foreground"
        >
          Align selected item with trigger (on by default; opens below when off)
        </Label>
      </div>
    </div>
  );
}

export function SelectDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={SELECT_EXAMPLES.hero}>
        <Select items={FRAMEWORKS}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select a framework" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="nextjs">Next.js</SelectItem>
              <SelectItem value="astro">Astro</SelectItem>
              <SelectItem value="remix">React Router</SelectItem>
              <SelectItem value="vite">Vite</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/select">
        <div className="flex flex-col gap-4">
          <CodeBlock code={SELECT_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={SELECT_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="The trigger offers `sm`, `default`, and `lg` heights that align cleanly with `Input` and `Button` of the same size."
          >
            <PreviewStage code={SELECT_EXAMPLES.sizes}>
              <div className="flex flex-wrap items-center gap-3">
                <Select items={DENSITY_ITEMS} defaultValue="compact">
                  <SelectTrigger size="sm" className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compact">Compact View</SelectItem>
                    <SelectItem value="comfortable">Standard View</SelectItem>
                    <SelectItem value="spacious">Spacious View</SelectItem>
                  </SelectContent>
                </Select>

                <Select items={DENSITY_ITEMS} defaultValue="comfortable">
                  <SelectTrigger size="default" className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compact">Compact View</SelectItem>
                    <SelectItem value="comfortable">Standard View</SelectItem>
                    <SelectItem value="spacious">Spacious View</SelectItem>
                  </SelectContent>
                </Select>

                <Select items={DENSITY_ITEMS} defaultValue="spacious">
                  <SelectTrigger size="lg" className="w-44">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compact">Compact View</SelectItem>
                    <SelectItem value="comfortable">Standard View</SelectItem>
                    <SelectItem value="spacious">Spacious View</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="groups"
            title="Groups & Separators"
            level={3}
            description="Organize long lists with `SelectGroup`, `SelectLabel`, and `SelectSeparator`; automatically constrains height to the available viewport with top and bottom hover scroll buttons."
          >
            <PreviewStage code={SELECT_EXAMPLES.groups}>
              <Select items={TIMEZONES} defaultValue="shanghai">
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Select a timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Asia Pacific</SelectLabel>
                    <SelectItem value="shanghai">China Standard Time (UTC+8)</SelectItem>
                    <SelectItem value="singapore">Singapore Time (UTC+8)</SelectItem>
                    <SelectItem value="tokyo">Japan Standard Time (UTC+9)</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Europe & North America</SelectLabel>
                    <SelectItem value="london">Greenwich Mean Time (UTC+0)</SelectItem>
                    <SelectItem value="berlin">Central European Time (UTC+1)</SelectItem>
                    <SelectItem value="new_york">Eastern Time (UTC-5)</SelectItem>
                    <SelectItem value="los_angeles">Pacific Time (UTC-8)</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="align-item"
            title="Dropdown Placement"
            level={3}
            description="Overlaps the trigger in place by default (`alignItemWithTrigger={true}`); pass `false` to anchor the popup below the trigger."
          >
            <PreviewStage code={SELECT_EXAMPLES.alignItem}>
              <AlignItemDemo />
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Invalid & Disabled Options"
            level={3}
            description="Passing `invalid` on the trigger immediately shows a danger border and outer ring; supports disabling the entire `Select` or individual `SelectItem` entries."
          >
            <PreviewStage code={SELECT_EXAMPLES.states}>
              <div className="flex w-full max-w-xs flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="demo-role-invalid" required>
                    Member Role
                  </Label>
                  <Select>
                    <SelectTrigger
                      id="demo-role-invalid"
                      invalid
                      className="w-full"
                      aria-describedby="demo-role-err"
                    >
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="viewer">Viewer</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="owner" disabled>
                        Organization Owner (Restricted)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p id="demo-role-err" className="text-xs text-danger-text">
                    Please assign at least one role permission.
                  </p>
                </div>

                <Select
                  disabled
                  items={{ enterprise: "Enterprise Cluster" }}
                  defaultValue="enterprise"
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enterprise">Enterprise Cluster</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection id="api" title="API Reference">
        <div className="flex flex-col gap-6">
          <ApiTable
            title="Select"
            description="Root state container built on `@base-ui/react/select`; renders no extra DOM node."
            rows={SELECT_ROOT_API_ROWS}
          />
          <ApiTable
            title="SelectTrigger"
            description="Raised physical trigger button with an automatic chevron indicator."
            rows={SELECT_TRIGGER_API_ROWS}
          />
          <ApiTable
            title="SelectContent"
            description="Single-layer RimGlass popup panel portaled to the top layer; child items follow the single-layer glass rule."
            rows={SELECT_CONTENT_API_ROWS}
          />
        </div>
      </DocSection>
    </>
  );
}
