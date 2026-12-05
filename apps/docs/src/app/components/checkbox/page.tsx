import type { Metadata } from "next";
import { CheckboxDocsContent } from "@/features/design-docs/components/checkbox-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Checkbox",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "indeterminate", label: "Indeterminate Parent-Child", level: 3 },
  { id: "states", label: "Validation & Disabled", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignCheckboxPage() {
  const sources = readComponentSources(["checkbox.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Checkbox"
      description="A checkbox component built on Base UI supporting checked, unchecked, and indeterminate states with native CSS stroke-path transitions."
      pathname="/components/checkbox"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Checkbox",
          href: "https://base-ui.com/react/components/checkbox",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <CheckboxDocsContent sources={sources} />
    </DocPageLayout>
  );
}
