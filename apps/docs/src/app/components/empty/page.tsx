import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { EmptyDocsContent } from "@/features/design-docs/components/empty-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Empty",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "outline", label: "Dashed Outline", level: 3 },
  { id: "with-input", label: "With Search Input", level: 3 },
  { id: "not-found", label: "404 Not Found", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignEmptyPage() {
  const sources = readComponentSources(["empty.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Empty"
      description="A composite empty-state component for empty lists, zero search results, or unconfigured views, with an icon pedestal, supporting copy, and action area."
      pathname="/components/empty"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <EmptyDocsContent sources={sources} />
    </DocPageLayout>
  );
}
