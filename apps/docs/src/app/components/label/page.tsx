import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { LabelDocsContent } from "@/features/design-docs/components/label-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Label",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "required", label: "Required Indicator", level: 3 },
  { id: "disabled", label: "Disabled State Sync", level: 3 },
  { id: "inline", label: "Wrapping Controls", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignLabelPage() {
  const sources = readComponentSources(["label.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Label"
      description="Renders an accessible label associated with a form control, supporting a required indicator and automatic disabled-state syncing for native and Base UI controls."
      pathname="/components/label"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <LabelDocsContent sources={sources} />
    </DocPageLayout>
  );
}
