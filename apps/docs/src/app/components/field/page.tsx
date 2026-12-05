import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { FieldDocsContent } from "@/features/design-docs/components/field-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Field",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "input-error", label: "Input & Validation Error", level: 3 },
  { id: "select", label: "With Select", level: 3 },
  { id: "checkbox-switch", label: "Checkbox & Switch", level: 3 },
  { id: "choice-card", label: "Choice Card", level: 3 },
  { id: "responsive", label: "Responsive Layout & Text Separator", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignFieldPage() {
  const sources = readComponentSources(["field.tsx", "label.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Field"
      description="An accessible form field system for composing labels, inputs, helper descriptions, validation errors, and semantic fieldsets, supporting vertical, horizontal, container-responsive, and choice-card layouts."
      pathname="/components/field"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Field",
          href: "https://base-ui.com/react/components/field",
          external: true,
        },
        {
          label: "Base UI Fieldset",
          href: "https://base-ui.com/react/components/fieldset",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <FieldDocsContent sources={sources} />
    </DocPageLayout>
  );
}
