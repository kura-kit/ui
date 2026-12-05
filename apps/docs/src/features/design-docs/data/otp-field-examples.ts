export const OTP_FIELD_EXAMPLES = {
  hero: `"use client";

import { useState } from "react";
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@kura-kit/ui/otp-field";

export function OTPFieldDemo() {
  const [value, setValue] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={value} onValueChange={setValue}>
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
        <OTPFieldSeparator />
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
      <p className="text-xs text-muted-foreground tabular-nums">
        {value ? \`Entered: \${value}\` : "Enter your 6-digit verification code"}
      </p>
    </div>
  );
}`,
  importCode: `import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@kura-kit/ui/otp-field";`,
  usageCode: `<OTPField length={6}>
  <OTPFieldGroup>
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
  </OTPFieldGroup>
  <OTPFieldSeparator />
  <OTPFieldGroup>
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
  </OTPFieldGroup>
</OTPField>`,
  joined: `<OTPField length={6} defaultValue="248910">
  <OTPFieldGroup variant="joined">
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
  </OTPFieldGroup>
</OTPField>`,
  alphanumeric: `<OTPField
  length={8}
  validationType="alphanumeric"
  normalizeValue={(val) => val.toUpperCase()}
  defaultValue="A7K9M2X4"
>
  <OTPFieldGroup>
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
  </OTPFieldGroup>
  <OTPFieldSeparator />
  <OTPFieldGroup>
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
    <OTPFieldSlot />
  </OTPFieldGroup>
</OTPField>`,
  maskAndSizes: `<div className="flex flex-col items-center gap-5">
  <OTPField length={4} size="sm" mask defaultValue="1234">
    <OTPFieldGroup>
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
    </OTPFieldGroup>
  </OTPField>

  <OTPField length={4} size="default" defaultValue="5678">
    <OTPFieldGroup>
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
    </OTPFieldGroup>
  </OTPField>

  <OTPField length={4} size="lg" defaultValue="90">
    <OTPFieldGroup>
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
      <OTPFieldSlot />
    </OTPFieldGroup>
  </OTPField>
</div>`,
  states: `<div className="flex flex-col gap-6">
  <Field data-disabled>
    <FieldLabel htmlFor="otp-disabled">Disabled</FieldLabel>
    <OTPField id="otp-disabled" length={4} defaultValue="4821" disabled>
      <OTPFieldGroup>
        <OTPFieldSlot />
        <OTPFieldSlot />
        <OTPFieldSlot />
        <OTPFieldSlot />
      </OTPFieldGroup>
    </OTPField>
  </Field>

  <Field data-invalid>
    <FieldLabel htmlFor="otp-invalid" required>Verification Code</FieldLabel>
    <OTPField id="otp-invalid" length={6} defaultValue="123456" invalid>
      <OTPFieldGroup>
        <OTPFieldSlot />
        <OTPFieldSlot />
        <OTPFieldSlot />
      </OTPFieldGroup>
      <OTPFieldSeparator />
      <OTPFieldGroup>
        <OTPFieldSlot />
        <OTPFieldSlot />
        <OTPFieldSlot />
      </OTPFieldGroup>
    </OTPField>
    <FieldError>Verification code is invalid or expired. Please request a new one.</FieldError>
  </Field>
</div>`,
} as const;
