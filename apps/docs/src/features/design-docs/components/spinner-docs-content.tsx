"use client";

import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import { Spinner } from "@kura-kit/ui/spinner";

const SPINNER_EXAMPLES = {
  hero: `import { Spinner } from "@kura-kit/ui/spinner";

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-2.5 text-sm text-foreground">
      <Spinner aria-hidden="true" />
      <span>Loading data...</span>
    </div>
  );
}`,
  importCode: `import { Spinner } from "@kura-kit/ui/spinner";`,
  usageCode: `<Spinner label="Loading content" />`,
  sizes: `import { Spinner } from "@kura-kit/ui/spinner";

export function SpinnerSizes() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="default" />
      <Spinner size="lg" />
    </div>
  );
}`,
  colors: `import { Spinner } from "@kura-kit/ui/spinner";

export function SpinnerColors() {
  return (
    <div className="flex items-center gap-5">
      <Spinner className="text-foreground" />
      <Spinner className="text-muted-foreground" />
      <Spinner className="text-accent-text" />
      <Spinner className="text-success-text" />
      <Spinner className="text-warning-text" />
      <Spinner className="text-danger-text" />
    </div>
  );
}`,
  composition: `import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import { Spinner } from "@kura-kit/ui/spinner";

export function SpinnerComposition() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Submitting</Button>
      <Button variant="outline" loading>
        Syncing
      </Button>
      <Badge variant="secondary">
        <Spinner size="xs" aria-hidden="true" />
        <span>Processing</span>
      </Badge>
    </div>
  );
}`,
} as const;

const SPINNER_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size",
    type: `"xs" | "sm" | "default" | "lg"`,
    defaultValue: `"default"`,
    description: "Size presets corresponding to 14px, 16px, 18px, and 24px.",
  },
  {
    prop: "label",
    type: "string",
    defaultValue: `"Loading"`,
    description:
      "Outputs `role=\"status\"` and `aria-label` when rendered standalone; automatically omitted when `aria-hidden=\"true\"` is passed alongside visible text.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class names; override the arc color with `text-*` utilities or customize dimensions.",
  },
];

export function SpinnerDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={SPINNER_EXAMPLES.hero}>
        <div className="flex items-center gap-2.5 text-sm text-foreground">
          <Spinner aria-hidden="true" />
          <span>Loading data...</span>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/spinner">
        <div className="flex flex-col gap-4">
          <CodeBlock code={SPINNER_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={SPINNER_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Provides four presets (`xs`, `sm`, `default`, and `lg`); the default `18px` aligns geometrically with toast and inline icons."
          >
            <PreviewStage code={SPINNER_EXAMPLES.sizes}>
              <div className="flex items-center gap-6 text-foreground">
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="xs" />
                  <span className="font-mono text-xs text-muted-foreground">xs</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="sm" />
                  <span className="font-mono text-xs text-muted-foreground">sm</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="default" />
                  <span className="font-mono text-xs text-muted-foreground">default</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Spinner size="lg" />
                  <span className="font-mono text-xs text-muted-foreground">lg</span>
                </div>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="colors"
            title="Color Inheritance"
            level={3}
            description="Both the track and active arc draw using `currentColor`, so you can customize colors directly with semantic text color utilities."
          >
            <PreviewStage code={SPINNER_EXAMPLES.colors}>
              <div className="flex items-center gap-5">
                <Spinner className="text-foreground" />
                <Spinner className="text-muted-foreground" />
                <Spinner className="text-accent-text" />
                <Spinner className="text-success-text" />
                <Spinner className="text-warning-text" />
                <Spinner className="text-danger-text" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="composition"
            title="With Buttons & Badges"
            level={3}
            description={'`Button` automatically embeds a `Spinner` when `loading` is enabled; pass `aria-hidden="true"` when pairing with visible text inside badges or status bars.'}
          >
            <PreviewStage code={SPINNER_EXAMPLES.composition}>
              <div className="flex flex-wrap items-center gap-3">
                <Button loading>Submitting</Button>
                <Button variant="outline" loading>
                  Syncing
                </Button>
                <Badge variant="secondary">
                  <Spinner size="xs" aria-hidden="true" />
                  <span>Processing</span>
                </Badge>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="`Spinner` forwards all attributes of the native `<svg>` element."
      >
        <ApiTable title="Spinner" rows={SPINNER_API_ROWS} />
      </DocSection>
    </>
  );
}
