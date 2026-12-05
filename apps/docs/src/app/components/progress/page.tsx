import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { ProgressDocsContent } from "@/features/design-docs/components/progress-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Progress",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "indeterminate-linear", label: "Indeterminate: Linear Sweep", level: 3 },
  { id: "indeterminate-trickle", label: "Indeterminate: Trickle", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignProgressPage() {
  const sources = readComponentSources(["progress.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Progress"
      description="A horizontal progress bar built on Base UI, supporting determinate percentages and two indeterminate animations: linear sweep and trickle."
      pathname="/components/progress"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Progress",
          href: "https://base-ui.com/react/components/progress",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <ProgressDocsContent sources={sources} />
    </DocPageLayout>
  );
}
