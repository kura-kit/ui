"use client";

import { Button } from "@kura-kit/ui/button";
import { Input } from "@kura-kit/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@kura-kit/ui/input-group";
import { Label } from "@kura-kit/ui/label";
import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { INPUT_EXAMPLES } from "@/features/design-docs/data/input-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";

const INPUT_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size",
    type: `"sm" | "default" | "lg"`,
    defaultValue: `"default"`,
    description: "Height preset (32px, 36px, or 44px), aligned with `Button` of the same size.",
  },
  {
    prop: "onValueChange",
    type: "(value: string, eventDetails) => void",
    defaultValue: "—",
    description: "Base UI value change callback receiving the string value and event details.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Marks the input as invalid, outputting `aria-invalid` and `data-invalid` while immediately showing a danger border and focus ring.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables input interaction and outputs the `data-disabled` attribute.",
  },
  {
    prop: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Sets the input to read-only and outputs `data-readonly`, while preserving text selection and copying.",
  },
  {
    prop: "render",
    type: "ReactElement | (props, state) => ReactElement",
    defaultValue: "—",
    description: "Base UI polymorphic render prop for replacing or composing the underlying element.",
  },
];

const INPUT_GROUP_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size (InputGroup)",
    type: `"sm" | "default" | "lg"`,
    defaultValue: `"default"`,
    description: "Controls the overall outer height of the grouped input.",
  },
  {
    prop: "align (InputGroupAddon)",
    type: `"inline-start" | "inline-end"`,
    defaultValue: `"inline-start"`,
    description: "Positions the addon on the left or right of the input with a divider border; clicking non-button areas automatically focuses the inner input.",
  },
  {
    prop: "stripPrefixes (InputGroupInput)",
    type: "string | readonly string[]",
    defaultValue: "—",
    description:
      "Automatically strips duplicate prefixes when pasting or typing; declaring `https://` or `http://` automatically handles both protocol prefixes.",
  },
];

export function InputDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={INPUT_EXAMPLES.hero}>
        <Input type="email" placeholder="name@example.com" className="max-w-xs" />
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/input">
        <div className="flex flex-col gap-4">
          <CodeBlock code={INPUT_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={INPUT_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Provides `sm`, `default`, and `lg` height presets that align cleanly with `Button` of the same size when placed side by side."
          >
            <PreviewStage code={INPUT_EXAMPLES.sizes}>
              <div className="flex w-full max-w-xs flex-col gap-3">
                <Input size="sm" placeholder="Small 32px" />
                <Input size="default" placeholder="Default 36px" />
                <Input size="lg" placeholder="Large 44px" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="prefix"
            title="Fixed Prefix (InputGroup)"
            level={3}
            description="Combine fixed prefixes and suffixes via `@kura-kit/ui/input-group`; configuring `stripPrefixes` automatically strips duplicate protocols when pasting a full URL."
          >
            <PreviewStage code={INPUT_EXAMPLES.prefix}>
              <div className="flex w-full max-w-sm flex-col gap-3">
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    stripPrefixes="https://"
                    placeholder="example.com"
                  />
                </InputGroup>
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>file://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    stripPrefixes="file://"
                    placeholder="/path/to/file"
                  />
                </InputGroup>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-label"
            title="With Label"
            level={3}
            description="Bind with `Label` via `id` and `htmlFor` so clicking the label focuses the input."
          >
            <PreviewStage code={INPUT_EXAMPLES.withLabel}>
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
            id="states"
            title="Validation, Read-Only & Disabled"
            level={3}
            description="`invalid` immediately displays a danger border and outer focus ring, paired with `aria-describedby` to associate the error message."
          >
            <PreviewStage code={INPUT_EXAMPLES.states}>
              <div className="flex w-full max-w-xs flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <Input
                    invalid
                    defaultValue="invalid-url"
                    aria-describedby="demo-url-error"
                  />
                  <p id="demo-url-error" className="text-xs text-danger-text">
                    Please enter a valid URL.
                  </p>
                </div>
                <Input readOnly defaultValue="https://example.com/v1" />
                <Input disabled placeholder="Editing is disabled" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-button"
            title="With Button"
            level={3}
            description="Default height matches `Button`."
          >
            <PreviewStage code={INPUT_EXAMPLES.withButton}>
              <div className="flex w-full max-w-sm items-center gap-2">
                <Input type="email" placeholder="name@example.com" />
                <Button>Submit</Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="file"
            title="File Input"
            level={3}
            description={'Includes built-in `file:` pseudo-element styling—just pass `type="file"`.'}
          >
            <PreviewStage code={INPUT_EXAMPLES.file}>
              <div className="flex w-full max-w-xs flex-col gap-2">
                <Label htmlFor="demo-upload-file">Upload file</Label>
                <Input id="demo-upload-file" type="file" />
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection id="api" title="API Reference">
        <div className="flex flex-col gap-6">
          <ApiTable
            title="Input"
            description="Built on `@base-ui/react/input` and forwards all native `<input>` attributes."
            rows={INPUT_API_ROWS}
          />
          <ApiTable
            title="InputGroup / InputGroupAddon / InputGroupInput"
            description="Exported from `@kura-kit/ui/input-group` for composing inputs with prefixes, suffixes, or inline actions."
            rows={INPUT_GROUP_API_ROWS}
          />
        </div>
      </DocSection>
    </>
  );
}
