import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  FIELD_API_ROWS,
  FIELD_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/field-api";
import { FIELD_EXAMPLES } from "@/features/design-docs/data/field-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
import { Checkbox } from "@kura-kit/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@kura-kit/ui/field";
import { Input } from "@kura-kit/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";
import { Switch } from "@kura-kit/ui/switch";

const DEPARTMENT_ITEMS = {
  engineering: "Engineering",
  design: "Product Design",
  operations: "Operations",
};

export function FieldDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={FIELD_EXAMPLES.hero}>
        <form className="w-full max-w-md">
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Account Profile</FieldLegend>
              <FieldDescription>
                This information will be used for account identification and billing notices.
              </FieldDescription>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="hero-name" required>
                    Name
                  </FieldLabel>
                  <Input id="hero-name" placeholder="Alex Chen" autoComplete="name" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="hero-email">Email</FieldLabel>
                  <Input
                    id="hero-email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                  />
                  <FieldDescription>
                    We will send important security alerts to this email address.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            <Field orientation="horizontal">
              <Checkbox id="hero-updates" defaultChecked />
              <FieldLabel htmlFor="hero-updates" className="font-normal">
                Receive product updates and weekly digest
              </FieldLabel>
            </Field>

            <Field orientation="horizontal">
              <Button type="button">Save changes</Button>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/field">
        <div className="flex flex-col gap-4">
          <CodeBlock code={FIELD_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={FIELD_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="input-error"
            title="Input & Validation Errors"
            level={3}
            description="Pair with `Input`, `FieldDescription`, and `FieldError`; `FieldError` accepts either a message string or an `errors` array, automatically deduplicating and rendering a list for multiple errors."
          >
            <PreviewStage code={FIELD_EXAMPLES.inputAndError}>
              <FieldGroup className="max-w-sm">
                <Field>
                  <FieldLabel htmlFor="field-username">Username</FieldLabel>
                  <Input id="field-username" placeholder="alexchen" />
                  <FieldDescription>Used as the unique identifier for your profile URL.</FieldDescription>
                </Field>

                <Field data-invalid>
                  <FieldLabel htmlFor="field-password">Password</FieldLabel>
                  <Input
                    id="field-password"
                    type="password"
                    defaultValue="1234"
                    invalid
                  />
                  <FieldError
                    errors={[
                      { message: "Password must be at least 8 characters long." },
                      { message: "Must include at least one letter and one number." },
                    ]}
                  />
                </Field>
              </FieldGroup>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="select"
            title="With Select"
            level={3}
            description="Compose with `Select`, automatically linking `htmlFor` to the `id` on `SelectTrigger`."
          >
            <PreviewStage code={FIELD_EXAMPLES.withSelect}>
              <Field className="max-w-sm">
                <FieldLabel htmlFor="field-department">Department</FieldLabel>
                <Select items={DEPARTMENT_ITEMS} defaultValue="engineering">
                  <SelectTrigger id="field-department" className="w-full">
                    <SelectValue placeholder="Select a department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Product Design</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
                <FieldDescription>Used to assign default workspace permissions and notification channels.</FieldDescription>
              </Field>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="checkbox-switch"
            title="Checkbox & Switch"
            level={3}
            description='Use `FieldLegend variant="label"` and `orientation="horizontal"` to arrange checkbox groups and aligned switch rows.'
          >
            <PreviewStage code={FIELD_EXAMPLES.checkboxAndSwitch}>
              <FieldGroup className="max-w-md">
                <FieldSet>
                  <FieldLegend variant="label">Desktop Sidebar Items</FieldLegend>
                  <FieldDescription>Choose which shortcuts appear in the sidebar.</FieldDescription>
                  <FieldGroup data-slot="checkbox-group">
                    <Field orientation="horizontal">
                      <Checkbox id="chk-recent" defaultChecked />
                      <FieldLabel htmlFor="chk-recent" className="font-normal">
                        Recent items
                      </FieldLabel>
                    </Field>
                    <Field orientation="horizontal">
                      <Checkbox id="chk-shared" />
                      <FieldLabel htmlFor="chk-shared" className="font-normal">
                        Shared docs
                      </FieldLabel>
                    </Field>
                  </FieldGroup>
                </FieldSet>

                <FieldSeparator />

                <Field orientation="horizontal">
                  <FieldLabel htmlFor="switch-2fa">
                    <FieldTitle>Two-Factor Authentication</FieldTitle>
                    <FieldDescription>
                      When enabled, a verification code is required when signing in on a new device.
                    </FieldDescription>
                  </FieldLabel>
                  <Switch id="switch-2fa" defaultChecked />
                </Field>
              </FieldGroup>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="choice-card"
            title="Choice Cards"
            level={3}
            description="Wrapping an inner `Field` inside `FieldLabel` automatically applies `surface-raised` card styling, making the entire card clickable with an accent border and subtle fill when selected."
          >
            <PreviewStage code={FIELD_EXAMPLES.choiceCard}>
              <FieldSet className="w-full max-w-md">
                <FieldLegend variant="label">Compute Environment</FieldLegend>
                <FieldDescription>Select the default deployment mode for this workspace.</FieldDescription>
                <FieldGroup className="gap-3">
                  <FieldLabel htmlFor="card-edge">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>Standard Nodes</FieldTitle>
                        <FieldDescription>
                          Ideal for general web services and autoscaling workloads.
                        </FieldDescription>
                      </FieldContent>
                      <Checkbox id="card-edge" defaultChecked />
                    </Field>
                  </FieldLabel>

                  <FieldLabel htmlFor="card-dedicated">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>Dedicated Cluster</FieldTitle>
                        <FieldDescription>
                          Provides isolated compute resources and fixed outbound network policies.
                        </FieldDescription>
                      </FieldContent>
                      <Checkbox id="card-dedicated" />
                    </Field>
                  </FieldLabel>
                </FieldGroup>
              </FieldSet>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="responsive"
            title="Responsive Layout & Text Separator"
            level={3}
            description='`FieldGroup` provides a container query context where `orientation="responsive"` stacks vertically in narrow containers and switches to side-by-side in wider ones; `FieldSeparator` supports centered section labels.'
          >
            <PreviewStage code={FIELD_EXAMPLES.responsive}>
              <FieldSet className="w-full max-w-xl">
                <FieldLegend>Team Information</FieldLegend>
                <FieldDescription>
                  Automatically switches to a side-by-side layout when the container reaches medium width.
                </FieldDescription>
                <FieldSeparator>Basic Settings</FieldSeparator>
                <FieldGroup>
                  <Field orientation="responsive">
                    <FieldContent>
                      <FieldLabel htmlFor="resp-name">Team Name</FieldLabel>
                      <FieldDescription>Displayed in the navigation bar and invitation emails.</FieldDescription>
                    </FieldContent>
                    <Input
                      id="resp-name"
                      placeholder="Acme Team"
                      className="@md/field-group:min-w-60"
                    />
                  </Field>
                  <Field orientation="responsive">
                    <FieldContent>
                      <FieldLabel htmlFor="resp-slug">URL Slug</FieldLabel>
                      <FieldDescription>Only lowercase letters, numbers, and hyphens are allowed.</FieldDescription>
                    </FieldContent>
                    <Input
                      id="resp-slug"
                      placeholder="example-team"
                      className="@md/field-group:min-w-60"
                    />
                  </Field>
                </FieldGroup>
              </FieldSet>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Except for `FieldSeparator` which uses Base UI `Separator` internally, all subcomponents can be composed in React Server Components (RSC) with zero client overhead and work with any form state or validation library."
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="Field" rows={FIELD_API_ROWS} />
          <ApiTable title="Subcomponents" rows={FIELD_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
