import type { Metadata } from "next";
import { ComboboxDocsContent } from "@/features/design-docs/components/combobox-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Combobox",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "multiple", label: "Multi-Select Tags", level: 3 },
  { id: "groups", label: "Groups & Separators", level: 3 },
  { id: "in-popup", label: "Search in Popup", level: 3 },
  { id: "states", label: "Disabled & Invalid", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignComboboxPage() {
  const sources = readComponentSources(["combobox.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Combobox"
      description="A searchable selection component combining text filtering with a suggestion dropdown, supporting single-select auto-highlight, multi-select pill tags, grouped filtering, and in-popup search."
      pathname="/components/combobox"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Combobox",
          href: "https://base-ui.com/react/components/combobox",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <ComboboxDocsContent sources={sources} />
    </DocPageLayout>
  );
}
