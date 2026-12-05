import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { InputDocsContent } from "@/features/design-docs/components/input-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Input",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "prefix", label: "Fixed Prefix Segment", level: 3 },
  { id: "with-label", label: "With Label", level: 3 },
  { id: "states", label: "Validation, Read-Only & Disabled", level: 3 },
  { id: "with-button", label: "With Button", level: 3 },
  { id: "file", label: "File Input", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignInputPage() {
  const sources = readComponentSources(["input.tsx", "input-group.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Input"
      description="A single-line text input built on Base UI with a subtly raised solid surface, paired with `InputGroup` for fixed protocol prefixes and automatic duplicate prefix stripping."
      pathname="/components/input"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Input",
          href: "https://base-ui.com/react/components/input",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <InputDocsContent sources={sources} />
    </DocPageLayout>
  );
}
