import type { Metadata } from "next";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { IntroContent } from "@/features/design-docs/components/intro-content";

export const metadata: Metadata = {
  title: "Introduction",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "principles", label: "Architecture & Design Principles" },
  { id: "rimglass", label: "RimGlass Orthogonal Material" },
  { id: "single-glass", label: "Single-Layer Glass Rule" },
  { id: "media-cards", label: "Media Card Highlight Layering" },
  { id: "tokens-radii", label: "Radii & Elevation Tokens" },
];

export default function DesignIntroPage() {
  return (
    <DocPageLayout
      group="Sections"
      title="Introduction"
      description="A component system built on Base UI accessibility primitives and Tailwind CSS v4, combining RimGlass translucent material and raised micro-surface specifications—available via package import or source-level customization."
      pathname="/introduction"
      toc={TOC_ITEMS}
      links={[
        { label: "Base UI", href: "https://base-ui.com", external: true },
        { label: "Usage", href: "/usage" },
        { label: "Colors", href: "/colors" },
      ]}
    >
      <IntroContent />
    </DocPageLayout>
  );
}
