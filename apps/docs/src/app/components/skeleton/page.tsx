import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { SkeletonDocsContent } from "@/features/design-docs/components/skeleton-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Skeleton",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "media-card", label: "Media Card", level: 3 },
  { id: "list-row", label: "List Row", level: 3 },
  { id: "text-block", label: "Text Block", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignSkeletonPage() {
  const sources = readComponentSources(["skeleton.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Skeleton"
      description="A skeleton placeholder component for loading states, using a viewport-synchronized shimmer animation to prevent layout shift before content arrives."
      pathname="/components/skeleton"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <SkeletonDocsContent sources={sources} />
    </DocPageLayout>
  );
}
