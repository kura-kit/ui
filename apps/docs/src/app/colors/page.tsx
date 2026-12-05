import type { Metadata } from "next";
import { ColorPaletteContent } from "@/features/design-docs/components/color-palette-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { COLOR_TOKEN_GROUPS } from "@/features/design-docs/data/color-tokens";

export const metadata: Metadata = {
  title: "Colors",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "conventions", label: "Naming & Usage Conventions" },
  ...COLOR_TOKEN_GROUPS.map((group) => ({
    id: group.id,
    label: group.title,
  })),
];

export default function DesignColorsPage() {
  return (
    <DocPageLayout
      group="Sections"
      title="Colors"
      description="Semantic color token system defined with OKLCH and `light-dark()`, resolving dynamically with the active color scheme and accent. Click any swatch to copy its computed color value."
      pathname="/colors"
      toc={TOC_ITEMS}
    >
      <ColorPaletteContent />
    </DocPageLayout>
  );
}
