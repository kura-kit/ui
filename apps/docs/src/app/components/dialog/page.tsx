import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { DialogDocsContent } from "@/features/design-docs/components/dialog-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Dialog",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "no-close-button", label: "Without Close Button", level: 3 },
  { id: "scrollable", label: "Scrollable Content & Sticky Footer", level: 3 },
  { id: "nested", label: "Nested Dialogs", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignDialogPage() {
  const sources = readComponentSources(["dialog.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Dialog"
      description="A high-contrast modal dialog layered over a soft-blur backdrop, supporting form editing, scrollable content with a sticky footer, nested depth stacking, and full keyboard accessibility."
      pathname="/components/dialog"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Dialog",
          href: "https://base-ui.com/react/components/dialog",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <DialogDocsContent sources={sources} />
    </DocPageLayout>
  );
}
