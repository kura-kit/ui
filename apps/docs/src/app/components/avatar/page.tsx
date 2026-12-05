import type { Metadata } from "next";
import { AvatarDocsContent } from "@/features/design-docs/components/avatar-docs-content";
import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import type { TocItem } from "@/features/design-docs/components/doc-toc";
import { readComponentSources } from "@/features/design-docs/utils/read-component-source";

export const metadata: Metadata = {
  title: "Avatar",
};

const TOC_ITEMS: readonly TocItem[] = [
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "sizes", label: "Sizes", level: 3 },
  { id: "fallback", label: "Fallback", level: 3 },
  { id: "badge", label: "Status Badge", level: 3 },
  { id: "group", label: "Avatar Group & Overflow", level: 3 },
  { id: "api", label: "API Reference" },
];

export default function DesignAvatarPage() {
  const sources = readComponentSources(["avatar.tsx"]);

  return (
    <DocPageLayout
      group="Components"
      title="Avatar"
      description="A circular media component for displaying user avatars with automatic fallback initials, status badges, and stacked collaborator groups."
      pathname="/components/avatar"
      toc={TOC_ITEMS}
      links={[
        {
          label: "Base UI Avatar",
          href: "https://base-ui.com/react/components/avatar",
          external: true,
        },
        { label: "API Reference", href: "#api" },
      ]}
    >
      <AvatarDocsContent sources={sources} />
    </DocPageLayout>
  );
}
