import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { OTPFieldDocsContent } from "@/features/design-docs/components/otp-field-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "OTP Field",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "joined", label: "Joined Group", level: 3 },
  { id: "alphanumeric", label: "Alphanumeric", level: 3 },
  { id: "mask-sizes", label: "Mask & Sizes", level: 3 },
  { id: "states", label: "Disabled & Invalid", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignOTPFieldPage() {
  const sources = readComponentSources(["otp-field.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="OTP Field"
      description="A multi-slot input control for one-time passcodes, verification codes, and PINs, supporting auto-advance, full paste, character filtering, and masked entry."
      pathname="/components/otp-field"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI OTP Field",
          href: "https://base-ui.com/react/components/otp-field",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <OTPFieldDocsContent sources={sources} />
    </DocPageLayout>
  );
}
