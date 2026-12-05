import type { Metadata } from "next";
import { ComponentsOverviewContent } from "@/features/design-docs/components/components-overview-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";

export const metadata: Metadata = {
  title: "Components",
};

export default function DesignComponentsOverviewPage() {
  return (
    <DocPageLayout
      group="Sections"
      title="Components"
      description=""
      pathname="/components"
    >
      <ComponentsOverviewContent />
    </DocPageLayout>
  );
}
