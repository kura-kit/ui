export const RADIO_GROUP_EXAMPLES = {
  hero: `import { Label } from "@kura-kit/ui/label";
import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";

export function RadioGroupDemo() {
  return (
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
  );
}`,
  importCode: `import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";`,
  usageCode: `<RadioGroup defaultValue="option-one">
  <div className="flex items-center gap-2.5">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
  <div className="flex items-center gap-2.5">
    <RadioGroupItem value="option-two" id="option-two" />
    <Label htmlFor="option-two">Option Two</Label>
  </div>
</RadioGroup>`,
  sizes: `<div className="flex flex-wrap items-center gap-8">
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
</div>`,
  description: `import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@kura-kit/ui/field";
import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";

export function RadioGroupDescription() {
  return (
    <RadioGroup defaultValue="comfortable" className="max-w-sm">
      <Field orientation="horizontal">
        <RadioGroupItem value="default" id="desc-default" />
        <FieldLabel htmlFor="desc-default">
          <FieldTitle>Default</FieldTitle>
          <FieldDescription>Standard spacing suitable for most interfaces.</FieldDescription>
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
          <FieldDescription>Tightens spacing to display higher information density.</FieldDescription>
        </FieldLabel>
      </Field>
    </RadioGroup>
  );
}`,
  choiceCard: `import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@kura-kit/ui/field";
import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";

export function RadioGroupChoiceCard() {
  return (
    <RadioGroup defaultValue="pro" className="max-w-sm">
      <FieldLabel htmlFor="plan-basic">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Starter</FieldTitle>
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
            <FieldDescription>Built for large organizations with dedicated deployments.</FieldDescription>
          </FieldContent>
          <RadioGroupItem value="enterprise" id="plan-enterprise" />
        </Field>
      </FieldLabel>
    </RadioGroup>
  );
}`,
  states: `<div className="flex w-full max-w-md flex-col gap-6">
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
          Selectable option
        </FieldLabel>
      </Field>
    </RadioGroup>
  </FieldSet>

  <FieldSet>
    <FieldLegend variant="label">Notification Method</FieldLegend>
    <FieldDescription>Choose at least one way to receive system alerts.</FieldDescription>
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
          SMS only
        </FieldLabel>
      </Field>
    </RadioGroup>
    <FieldError>Please select a notification method before submitting.</FieldError>
  </FieldSet>
</div>`,
} as const;
