import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { ItemDocsContent } from "@/features/design-docs/components/item-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Item",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "variants", label: "Variants", level: 3 },
  { id: "sizes", label: "Size & Density", level: 3 },
  { id: "group", label: "Groups & Separators", level: 3 },
  { id: "header-footer", label: "Header & Footer Slots", level: 3 },
  { id: "as-link", label: "Polymorphic Link", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignItemPage() {
  const sources = readComponentSources(["item.tsx", "render-slot.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Item"
      description="A flexible composite layout component for list rows, settings items, notification entries, and summary cards, supporting leading media, action slots, group separators, and polymorphic rendering."
      pathname="/components/item"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI useRender",
          href: "https://base-ui.com/react/utils/use-render",
          external: true,
        },
        {
          label: "Base UI Separator",
          href: "https://base-ui.com/react/components/separator",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <ItemDocsContent sources={sources} />
    </DocPageLayout>
  );
}
