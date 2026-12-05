import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { ToastDocsContent } from "@/features/design-docs/components/toast-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Toast",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "specimens", label: "RimGlass Specimens", level: 3 },
  { id: "variants", label: "Variants & Queue Stacking", level: 3 },
  { id: "action", label: "Description & Undo Action", level: 3 },
  { id: "promise", label: "Async Promise Transitions", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignToastPage() {
  const sources = readComponentSources([
    "toast/index.ts",
    "toast/toast-store.ts",
    "toast/toast.tsx",
    "toast/toaster.tsx",
  ]);

  return (
    <DocPageLayout
      group="Components"
      title="Toast"
      description="An imperative global notification component using top-layer RimGlass material, supporting viewport queue stacking, in-place morphing transitions, and async state binding."
      pathname="/components/toast"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <ToastDocsContent sources={sources} />
    </DocPageLayout>
  );
}
