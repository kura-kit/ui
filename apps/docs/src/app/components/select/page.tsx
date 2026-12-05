import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { SelectDocsContent } from "@/features/design-docs/components/select-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Select",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "groups", label: "Groups & Separators", level: 3 },
  { id: "align-item", label: "Popper Below Trigger", level: 3 },
  { id: "states", label: "Invalid & Disabled Options", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignSelectPage() {
  const sources = readComponentSources(["select.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Select"
      description="A dropdown select component built on Base UI, supporting keyboard typeahead, scrollable groups, item-aligned positioning, and a top-layer RimGlass popup."
      pathname="/components/select"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Select",
          href: "https://base-ui.com/react/components/select",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <SelectDocsContent sources={sources} />
    </DocPageLayout>
  );
}
