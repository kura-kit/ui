import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { UsageContent } from "@/features/design-docs/components/usage-content";

export const metadata: Metadata = {
  title: "Usage",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "On-Demand Imports" },
  { id: "a11y", label: "Accessibility & Fallbacks" },
  { id: "guidelines", label: "Engineering Guidelines" },
];

export default function DesignUsagePage() {
  return (
    <DocPageLayout
      group="Sections"
      title="Usage"
      description="Integrate `@kura-kit/ui` style tokens and component subpaths in a Tailwind CSS v4 project, and learn about built-in accessibility media-query fallbacks and engineering constraints."
      pathname="/usage"
      toc={TOC_ITEMS}
    >
      <UsageContent />
    </DocPageLayout>
  );
}
