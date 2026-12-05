export const FIELD_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";
import { Checkbox } from "@kura-kit/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@kura-kit/ui/field";
import { Input } from "@kura-kit/ui/input";

export function FieldDemo() {
  return (
    <form className="w-full max-w-md">
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Account Profile</FieldLegend>
          <FieldDescription>
            This information is used for account identification and billing notices.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="hero-name" required>
                Name
              </FieldLabel>
              <Input id="hero-name" placeholder="Zhang San" autoComplete="name" />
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
                We'll send important security alerts to this email address.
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
          <Button type="button">Save Changes</Button>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}`,
  importCode: `import {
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
} from "@kura-kit/ui/field";`,
  usageCode: `<FieldSet>
  <FieldLegend>Profile</FieldLegend>
  <FieldDescription>Update your public display details.</FieldDescription>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" placeholder="zhangsan" autoComplete="off" />
      <FieldDescription>Choose a unique username for your account.</FieldDescription>
    </Field>
    <Field data-invalid>
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <Input id="password" type="password" invalid />
      <FieldError>Password must be at least 8 characters long.</FieldError>
    </Field>
  </FieldGroup>
</FieldSet>`,
  inputAndError: `<FieldGroup className="max-w-sm">
  <Field>
    <FieldLabel htmlFor="field-username">Username</FieldLabel>
    <Input id="field-username" placeholder="zhangsan" />
    <FieldDescription>Used as the unique identifier for your profile URL.</FieldDescription>
  </Field>

  <Field data-invalid>
    <FieldLabel htmlFor="field-password">Password</FieldLabel>
    <Input id="field-password" type="password" defaultValue="1234" invalid />
    <FieldError
      errors={[
        { message: "Password must be at least 8 characters long." },
        { message: "Must include at least one letter and one number." },
      ]}
    />
  </Field>
</FieldGroup>`,
  withSelect: `<Field className="max-w-sm">
  <FieldLabel htmlFor="field-department">Department</FieldLabel>
  <Select
    items={{
      engineering: "Engineering",
      design: "Product Design",
      operations: "Operations",
    }}
    defaultValue="engineering"
  >
    <SelectTrigger id="field-department" className="w-full">
      <SelectValue placeholder="Select department" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="engineering">Engineering</SelectItem>
      <SelectItem value="design">Product Design</SelectItem>
      <SelectItem value="operations">Operations</SelectItem>
    </SelectContent>
  </Select>
  <FieldDescription>Assigns default workspace permissions and notification channels.</FieldDescription>
</Field>`,
  checkboxAndSwitch: `<FieldGroup className="max-w-md">
  <FieldSet>
    <FieldLegend variant="label">Sidebar Items</FieldLegend>
    <FieldDescription>Choose shortcuts to display in the sidebar.</FieldDescription>
    <FieldGroup data-slot="checkbox-group">
      <Field orientation="horizontal">
        <Checkbox id="chk-recent" defaultChecked />
        <FieldLabel htmlFor="chk-recent" className="font-normal">
          Recent Files
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="chk-shared" />
        <FieldLabel htmlFor="chk-shared" className="font-normal">
          Shared Documents
        </FieldLabel>
      </Field>
    </FieldGroup>
  </FieldSet>

  <FieldSeparator />

  <Field orientation="horizontal">
    <FieldLabel htmlFor="switch-2fa">
      <FieldTitle>Two-Factor Authentication</FieldTitle>
      <FieldDescription>
        Require a verification code when signing in from a new device.
      </FieldDescription>
    </FieldLabel>
    <Switch id="switch-2fa" defaultChecked />
  </Field>
</FieldGroup>`,
  choiceCard: `<FieldSet className="w-full max-w-md">
  <FieldLegend variant="label">Compute Environment</FieldLegend>
  <FieldDescription>Select the default deployment mode for this workspace.</FieldDescription>
  <FieldGroup className="gap-3">
    <FieldLabel htmlFor="card-edge">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>Standard Node</FieldTitle>
          <FieldDescription>
            Best for general web services and auto-scaling workloads.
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
            Provides isolated compute resources and fixed egress policies.
          </FieldDescription>
        </FieldContent>
        <Checkbox id="card-dedicated" />
      </Field>
    </FieldLabel>
  </FieldGroup>
</FieldSet>`,
  responsive: `<FieldSet className="w-full max-w-xl">
  <FieldLegend>Team Details</FieldLegend>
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
      <Input id="resp-name" placeholder="Example Team" className="@md/field-group:min-w-60" />
    </Field>
    <Field orientation="responsive">
      <FieldContent>
        <FieldLabel htmlFor="resp-slug">URL Slug</FieldLabel>
        <FieldDescription>Lowercase letters, numbers, and hyphens only.</FieldDescription>
      </FieldContent>
      <Input id="resp-slug" placeholder="example-team" className="@md/field-group:min-w-60" />
    </Field>
  </FieldGroup>
</FieldSet>`,
} as const;
