import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { SwitchDocsContent } from "@/features/design-docs/components/switch-docs-content";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Switch",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "controlled", label: "Settings Card", level: 3 },
  { id: "states", label: "Validation & Disabled", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignSwitchPage() {
  const sources = readComponentSources(["switch.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Switch"
      description="A two-state toggle control built on Base UI for switching immediately between on and off states."
      pathname="/components/switch"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Switch",
          href: "https://base-ui.com/react/components/switch",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <SwitchDocsContent sources={sources} />
    </DocPageLayout>
  );
}
