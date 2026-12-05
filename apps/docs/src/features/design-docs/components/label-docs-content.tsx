import { Checkbox } from "@kura-kit/ui/checkbox";
import { Input } from "@kura-kit/ui/input";
import { Label } from "@kura-kit/ui/label";
import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";

const LABEL_EXAMPLES = {
  hero: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

export function LabelDemo() {
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="accept-terms" defaultChecked />
      <Label htmlFor="accept-terms" className="cursor-pointer">
        Accept terms of service and privacy policy
      </Label>
    </div>
  );
}`,
  importCode: `import { Label } from "@kura-kit/ui/label";`,
  usageCode: `<Label htmlFor="email">Email address</Label>`,
  required: `import { Input } from "@kura-kit/ui/input";
import { Label } from "@kura-kit/ui/label";

export function LabelRequired() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="service-url" required>
        Service URL
      </Label>
      <Input
        id="service-url"
        type="url"
        required
        placeholder="https://example.com/api"
      />
    </div>
  );
}`,
  disabled: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Input } from "@kura-kit/ui/input";
import { Label } from "@kura-kit/ui/label";

export function LabelDisabled() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="group flex flex-col gap-2" data-disabled="true">
        <Label htmlFor="readonly-token">Access token</Label>
        <Input id="readonly-token" disabled defaultValue="••••••••••••" />
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="notify-disabled" disabled />
        <Label htmlFor="notify-disabled">Receive system notifications</Label>
      </div>
    </div>
  );
}`,
  inline: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

export function LabelInline() {
  return (
    <Label className="cursor-pointer gap-2">
      <Checkbox defaultChecked />
      <span>Enable auto-save</span>
    </Label>
  );
}`,
} as const;

const LABEL_API_ROWS: readonly ApiRow[] = [
  {
    prop: "htmlFor",
    type: "string",
    defaultValue: "—",
    description: "Associates the label with a target form control's `id`; clicking the label focuses or toggles the control.",
  },
  {
    prop: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the associated field as required, rendering a decorative `aria-hidden` asterisk and setting `data-required`.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Explicitly applies disabled styling; also automatically responds to `peer-disabled`, `peer-data-disabled`, `has-[:disabled]`, `has-data-disabled`, and `group-data-[disabled=true]`.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class names; forwards all native `<label>` attributes and `ref`.",
  },
];

export function LabelDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={LABEL_EXAMPLES.hero}>
        <div className="flex items-center gap-2.5">
          <Checkbox id="demo-accept-terms" defaultChecked />
          <Label htmlFor="demo-accept-terms" className="cursor-pointer">
            Accept terms of service and privacy policy
          </Label>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/label">
        <div className="flex flex-col gap-4">
          <CodeBlock code={LABEL_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={LABEL_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="required"
            title="Required Indicator"
            level={3}
            description="Passing `required` renders a decorative `aria-hidden` asterisk to the right of the text so screen readers do not announce it twice alongside the control's own `required` attribute."
          >
            <PreviewStage code={LABEL_EXAMPLES.required}>
              <div className="flex w-full max-w-xs flex-col gap-2">
                <Label htmlFor="demo-service-url" required>
                  Service URL
                </Label>
                <Input
                  id="demo-service-url"
                  type="url"
                  required
                  placeholder="https://example.com/api"
                />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="disabled"
            title="Disabled State Sync"
            level={3}
            description="Supports both native `:disabled` and Base UI `data-disabled` selectors, automatically dimming the label whether arranged as a sibling or parent wrapper."
          >
            <PreviewStage code={LABEL_EXAMPLES.disabled}>
              <div className="flex w-full max-w-xs flex-col gap-4">
                <div className="group flex flex-col gap-2" data-disabled="true">
                  <Label htmlFor="demo-readonly-token">Access token</Label>
                  <Input
                    id="demo-readonly-token"
                    disabled
                    defaultValue="••••••••••••"
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  <Checkbox id="demo-notify-disabled" disabled />
                  <Label htmlFor="demo-notify-disabled">Receive system notifications</Label>
                </div>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="inline"
            title="Wrapped Control"
            level={3}
            description="Nesting a `Checkbox` or `Switch` directly inside `Label` shares the click target without needing explicit `id` and `htmlFor` attributes."
          >
            <PreviewStage code={LABEL_EXAMPLES.inline}>
              <Label className="cursor-pointer gap-2">
                <Checkbox defaultChecked />
                <span>Enable auto-save</span>
              </Label>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="`Label` forwards all attributes of the native `<label>` element."
      >
        <ApiTable title="Label" rows={LABEL_API_ROWS} />
      </DocSection>
    </>
  );
}
