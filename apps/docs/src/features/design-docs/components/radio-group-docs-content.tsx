import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { RADIO_GROUP_EXAMPLES } from "@/features/design-docs/data/radio-group-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@kura-kit/ui/field";
import { Label } from "@kura-kit/ui/label";
import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";

const RADIO_GROUP_API_ROWS: readonly ApiRow[] = [
  {
    prop: "value / defaultValue",
    type: "Value",
    defaultValue: "—",
    description: "Controlled or uncontrolled selected value, managed by Base UI `RadioGroup` with hidden native input synchronization.",
  },
  {
    prop: "onValueChange",
    type: "(value: Value, eventDetails) => void",
    defaultValue: "—",
    description: "Callback invoked when the selected option changes.",
  },
  {
    prop: "name / required",
    type: "string / boolean",
    defaultValue: "—",
    description: "Native form field name and required constraint, supporting form submission and arrow-key roving navigation.",
  },
  {
    prop: "disabled / readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Disables or sets the entire group to read-only, automatically propagating to all `RadioGroupItem` elements.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the group as invalid, outputting `aria-invalid` and `data-invalid`.",
  },
];

const RADIO_ITEM_API_ROWS: readonly ApiRow[] = [
  {
    prop: "value",
    type: "Value",
    defaultValue: "Required",
    description: "Unique value identifying this radio option within the group.",
  },
  {
    prop: "size",
    type: '"sm" | "default" | "lg"',
    defaultValue: '"default"',
    description: "Outer ring and inner dot size, corresponding to 16px, 18px, and 20px.",
  },
  {
    prop: "disabled / readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Controls disabled or read-only state for an individual option, automatically dimming associated `Label` / `FieldLabel` elements.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description: "Validation error state; outputs `aria-invalid` and `data-invalid` and renders a danger border and focus ring.",
  },
];

export function RadioGroupDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={RADIO_GROUP_EXAMPLES.hero}>
        <RadioGroup defaultValue="comfortable" className="w-fit">
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="default" id="rg-hero-default" />
            <Label htmlFor="rg-hero-default" className="cursor-pointer">
              Default
            </Label>
          </div>
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="comfortable" id="rg-hero-comfortable" />
            <Label htmlFor="rg-hero-comfortable" className="cursor-pointer">
              Comfortable
            </Label>
          </div>
          <div className="flex items-center gap-2.5">
            <RadioGroupItem value="compact" id="rg-hero-compact" />
            <Label htmlFor="rg-hero-compact" className="cursor-pointer">
              Compact
            </Label>
          </div>
        </RadioGroup>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/radio-group">
        <div className="flex flex-col gap-4">
          <CodeBlock code={RADIO_GROUP_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={RADIO_GROUP_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Supports `sm` (16px), `default` (18px), and `lg` (20px) presets, matching the visual scale of `Checkbox`."
          >
            <PreviewStage code={RADIO_GROUP_EXAMPLES.sizes}>
              <div className="flex flex-wrap items-center gap-8">
                <RadioGroup defaultValue="sm" className="w-fit">
                  <Label className="cursor-pointer gap-2">
                    <RadioGroupItem value="sm" size="sm" />
                    <span>Small (sm)</span>
                  </Label>
                </RadioGroup>
                <RadioGroup defaultValue="default" className="w-fit">
                  <Label className="cursor-pointer gap-2">
                    <RadioGroupItem value="default" size="default" />
                    <span>Default (default)</span>
                  </Label>
                </RadioGroup>
                <RadioGroup defaultValue="lg" className="w-fit">
                  <Label className="cursor-pointer gap-2">
                    <RadioGroupItem value="lg" size="lg" />
                    <span>Large (lg)</span>
                  </Label>
                </RadioGroup>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="description"
            title="With Description"
            level={3}
            description="Wrap `FieldTitle` and `FieldDescription` inside `FieldLabel` so clicking either the title or description selects the radio option."
          >
            <PreviewStage code={RADIO_GROUP_EXAMPLES.description}>
              <RadioGroup defaultValue="comfortable" className="max-w-sm">
                <Field orientation="horizontal">
                  <RadioGroupItem value="default" id="desc-default" />
                  <FieldLabel htmlFor="desc-default">
                    <FieldTitle>Default</FieldTitle>
                    <FieldDescription>Standard spacing suited for most interfaces.</FieldDescription>
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="comfortable" id="desc-comfortable" />
                  <FieldLabel htmlFor="desc-comfortable">
                    <FieldTitle>Comfortable</FieldTitle>
                    <FieldDescription>Leaves generous breathing room between elements.</FieldDescription>
                  </FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="compact" id="desc-compact" />
                  <FieldLabel htmlFor="desc-compact">
                    <FieldTitle>Compact</FieldTitle>
                    <FieldDescription>Reduces spacing to display higher information density.</FieldDescription>
                  </FieldLabel>
                </Field>
              </RadioGroup>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="choice-card"
            title="Choice Cards"
            level={3}
            description="Wrap an inner `Field` inside `FieldLabel` to make the entire card clickable, automatically highlighting its border and subtle background when selected."
          >
            <PreviewStage code={RADIO_GROUP_EXAMPLES.choiceCard}>
              <RadioGroup defaultValue="pro" className="max-w-sm">
                <FieldLabel htmlFor="plan-basic">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Basic</FieldTitle>
                      <FieldDescription>For personal use and small collaborative projects.</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="basic" id="plan-basic" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="plan-pro">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Pro</FieldTitle>
                      <FieldDescription>Higher quotas and team permission management.</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="pro" id="plan-pro" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="plan-enterprise">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Enterprise</FieldTitle>
                      <FieldDescription>Built for large organizations and dedicated deployments.</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="enterprise" id="plan-enterprise" />
                  </Field>
                </FieldLabel>
              </RadioGroup>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Disabled & Invalid"
            level={3}
            description="Supports group-level or item-level `disabled`, as well as `invalid` validation feedback paired with `FieldError`."
          >
            <PreviewStage code={RADIO_GROUP_EXAMPLES.states}>
              <div className="flex w-full max-w-md flex-col gap-6">
                <FieldSet>
                  <FieldLegend variant="label">Disabled</FieldLegend>
                  <RadioGroup defaultValue="option-2" className="w-fit">
                    <Field orientation="horizontal" data-disabled>
                      <RadioGroupItem value="option-1" id="state-disabled-1" disabled />
                      <FieldLabel htmlFor="state-disabled-1" className="font-normal">
                        Disabled option
                      </FieldLabel>
                    </Field>
                    <Field orientation="horizontal">
                      <RadioGroupItem value="option-2" id="state-disabled-2" />
                      <FieldLabel htmlFor="state-disabled-2" className="font-normal">
                        Available option
                      </FieldLabel>
                    </Field>
                  </RadioGroup>
                </FieldSet>

                <FieldSet>
                  <FieldLegend variant="label">Notification Method</FieldLegend>
                  <FieldDescription>Select at least one way to receive system alerts.</FieldDescription>
                  <RadioGroup invalid className="w-fit">
                    <Field orientation="horizontal" data-invalid>
                      <RadioGroupItem value="email" id="state-invalid-email" invalid />
                      <FieldLabel htmlFor="state-invalid-email" className="font-normal">
                        Email only
                      </FieldLabel>
                    </Field>
                    <Field orientation="horizontal" data-invalid>
                      <RadioGroupItem value="sms" id="state-invalid-sms" invalid />
                      <FieldLabel htmlFor="state-invalid-sms" className="font-normal">
                        SMS alerts only
                      </FieldLabel>
                    </Field>
                  </RadioGroup>
                  <FieldError>Please select a notification method before submitting.</FieldError>
                </FieldSet>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description={'Built on `@base-ui/react/radio-group` and `@base-ui/react/radio`, automatically managing arrow-key focus movement, `role="radiogroup"`, and hidden form inputs.'}
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="RadioGroup" rows={RADIO_GROUP_API_ROWS} />
          <ApiTable title="RadioGroupItem" rows={RADIO_ITEM_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
