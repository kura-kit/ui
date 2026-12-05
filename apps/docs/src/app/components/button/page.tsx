import type { Metadata } from "next";
import { ButtonDocsContent } from "@/features/design-docs/components/button-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Button",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "variants", label: "Variants", level: 3 },
  { id: "size", label: "Sizes", level: 3 },
  { id: "icon", label: "Icon Only", level: 3 },
  { id: "with-icon", label: "With Icon", level: 3 },
  { id: "rounded", label: "Pill Rounded", level: 3 },
  { id: "states", label: "Loading & Disabled", level: 3 },
  { id: "as-link", label: "Polymorphic Link", level: 3 },
  { id: "playground", label: "Interactive Playground" },
  { id: "api", label: "API Reference" },
];

export default function DesignButtonPage() {
  const sources = readComponentSources(["button.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Button"
      description="A button component built on Base UI for triggering immediate actions or navigation, featuring focusable disabled states, loading states, and a RimGlass variant."
      pathname="/components/button"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Button",
          href: "https://base-ui.com/react/components/button",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <ButtonDocsContent sources={sources} />
    </DocPageLayout>
  );
}
