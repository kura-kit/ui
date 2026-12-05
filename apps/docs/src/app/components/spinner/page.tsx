import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { SpinnerDocsContent } from "@/features/design-docs/components/spinner-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Spinner",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "colors", label: "Color Inheritance", level: 3 },
  { id: "composition", label: "With Button & Badge", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignSpinnerPage() {
  const sources = readComponentSources(["spinner.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Spinner"
      description="A lightweight SVG loading indicator for asynchronous operations that inherits the surrounding text color via `currentColor`."
      pathname="/components/spinner"
      toc={TOC_ITEMS}
      links={[{ label: "API Reference", href: "#api" }]}
    >
      <SpinnerDocsContent sources={sources} />
    </DocPageLayout>
  );
}
