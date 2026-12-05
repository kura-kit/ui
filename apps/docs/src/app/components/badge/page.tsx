import type { Metadata } from "next";
import { BadgeDocsContent } from "@/features/design-docs/components/badge-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Badge",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "variants", label: "Variants", level: 3 },
  { id: "semantic", label: "Semantic States", level: 3 },
  { id: "with-icon", label: "With Icon", level: 3 },
  { id: "counter", label: "Counter", level: 3 },
  { id: "as-link", label: "Polymorphic Link", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignBadgePage() {
  const sources = readComponentSources(["badge.tsx", "render-slot.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Badge"
      description="A badge component for status categories, numeric counts, or compact attribute tags, supporting polymorphic rendering and semantic colors."
      pathname="/components/badge"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI useRender",
          href: "https://base-ui.com/react/utils/use-render",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <BadgeDocsContent sources={sources} />
    </DocPageLayout>
  );
}
