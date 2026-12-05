import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { DrawerDocsContent } from "@/features/design-docs/components/drawer-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Drawer",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "directions", label: "Directions", level: 3 },
  { id: "scrollable", label: "Scrollable Content", level: 3 },
  { id: "with-form", label: "Form Drawer", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignDrawerPage() {
  const sources = readComponentSources(["drawer.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Drawer"
      description="A gesture-driven drawer panel that slides smoothly from any screen edge over a dimmed blur backdrop, supporting four directions, 1:1 drag-to-dismiss, snap points, and independent scrolling."
      pathname="/components/drawer"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Drawer",
          href: "https://base-ui.com/react/components/drawer",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <DrawerDocsContent sources={sources} />
    </DocPageLayout>
  );
}
