"use client";

import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  OTP_FIELD_API_ROWS,
  OTP_FIELD_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/otp-field-api";
import { OTP_FIELD_EXAMPLES } from "@/features/design-docs/data/otp-field-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Field, FieldError, FieldLabel } from "@kura-kit/ui/field";
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@kura-kit/ui/otp-field";
import { useState } from "react";

function HeroOTPFieldDemo() {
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
        {value ? `Entered: ${value}` : "Enter the 6-digit verification code"}
      </p>
    </div>
  );
}

export function OTPFieldDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={OTP_FIELD_EXAMPLES.hero}>
        <HeroOTPFieldDemo />
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/otp-field">
        <div className="flex flex-col gap-4">
          <CodeBlock code={OTP_FIELD_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={OTP_FIELD_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="joined"
            title="Joined Group"
            level={3}
            description='Set `OTPFieldGroup` to `variant="joined"` to seamlessly merge adjacent slots.'
          >
            <PreviewStage code={OTP_FIELD_EXAMPLES.joined}>
              <OTPField length={6} defaultValue="248910">
                <OTPFieldGroup variant="joined">
                  <OTPFieldSlot />
                  <OTPFieldSlot />
                  <OTPFieldSlot />
                  <OTPFieldSlot />
                  <OTPFieldSlot />
                  <OTPFieldSlot />
                </OTPFieldGroup>
              </OTPField>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="alphanumeric"
            title="Alphanumeric"
            level={3}
            description='Set `validationType="alphanumeric"` and auto-uppercase characters via `normalizeValue`.'
          >
            <PreviewStage code={OTP_FIELD_EXAMPLES.alphanumeric}>
              <OTPField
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
              </OTPField>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="mask-sizes"
            title="Masked & Sizes"
            level={3}
            description="Supports `mask` to obscure characters with password dots, plus `sm` (36px), `default` (40px), and `lg` (48px) size presets."
          >
            <PreviewStage code={OTP_FIELD_EXAMPLES.maskAndSizes}>
              <div className="flex flex-col items-center gap-5">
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
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Disabled & Invalid"
            level={3}
            description="Pass `disabled` or `invalid` to the `OTPField` root, and all child slots automatically sync interaction and danger-state visual feedback."
          >
            <PreviewStage code={OTP_FIELD_EXAMPLES.states}>
              <div className="flex flex-col gap-6">
                <Field data-disabled>
                  <FieldLabel htmlFor="otp-disabled">Disabled</FieldLabel>
                  <OTPField
                    id="otp-disabled"
                    length={4}
                    defaultValue="4821"
                    disabled
                  >
                    <OTPFieldGroup>
                      <OTPFieldSlot />
                      <OTPFieldSlot />
                      <OTPFieldSlot />
                      <OTPFieldSlot />
                    </OTPFieldGroup>
                  </OTPField>
                </Field>

                <Field data-invalid>
                  <FieldLabel htmlFor="otp-invalid" required>
                    Verification Code
                  </FieldLabel>
                  <OTPField
                    id="otp-invalid"
                    length={6}
                    defaultValue="123456"
                    invalid
                  >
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
                  <FieldError>Invalid or expired verification code. Please request a new one.</FieldError>
                </Field>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description={'Built on `@base-ui/react/otp-field` with default `autocomplete="one-time-code"` SMS autofill, full-string paste distribution, and complete keyboard navigation.'}
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="OTPField" rows={OTP_FIELD_API_ROWS} />
          <ApiTable title="Subcomponents" rows={OTP_FIELD_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
