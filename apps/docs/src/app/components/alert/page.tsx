import type { Metadata } from "next";
import { AlertDocsContent } from "@/features/design-docs/components/alert-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Alert",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "variants", label: "Semantic Variants", level: 3 },
  { id: "action", label: "With Action", level: 3 },
  { id: "title-only", label: "Title Only", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignAlertPage() {
  const sources = readComponentSources(["alert.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Alert"
      description="A solid banner component for displaying important notices, status feedback, or inline warnings within the page flow."
      pathname="/components/alert"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <AlertDocsContent sources={sources} />
    </DocPageLayout>
  );
}
