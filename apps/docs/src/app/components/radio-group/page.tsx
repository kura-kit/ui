import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { RadioGroupDocsContent } from "@/features/design-docs/components/radio-group-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Radio Group",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "description", label: "With Description", level: 3 },
  { id: "choice-card", label: "Choice Card", level: 3 },
  { id: "states", label: "Disabled & Invalid", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignRadioGroupPage() {
  const sources = readComponentSources(["radio-group.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Radio Group"
      description="A set of mutually exclusive radio options where only one item can be selected at a time, supporting arrow-key navigation, three sizes, choice cards, and validation feedback."
      pathname="/components/radio-group"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Radio Group",
          href: "https://base-ui.com/react/components/radio-group",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <RadioGroupDocsContent sources={sources} />
    </DocPageLayout>
  );
}
