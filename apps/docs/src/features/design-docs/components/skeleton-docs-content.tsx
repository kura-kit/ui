import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { SKELETON_EXAMPLES } from "@/features/design-docs/data/skeleton-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Skeleton } from "@kura-kit/ui/skeleton";

const SKELETON_API_ROWS: readonly ApiRow[] = [
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description:
      "Controls the placeholder dimensions and border radius, such as `h-4 w-48`, `rounded-full`, or `rounded-[var(--radius-card)]`.",
  },
  {
    prop: "aria-hidden",
    type: "boolean",
    defaultValue: "true",
    description: "Hidden from screen readers by default to prevent meaningless placeholder nodes from disrupting assistive technology announcements.",
  },
];

export function SkeletonDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={SKELETON_EXAMPLES.hero}>
        <div className="flex items-center gap-3.5">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/skeleton">
        <div className="flex flex-col gap-4">
          <CodeBlock code={SKELETON_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={SKELETON_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="media-card"
            title="Media Card"
            level={3}
            description="Pair with `aspect-[2/3]` and `rounded-[var(--radius-card)]` to lock the card aspect ratio."
          >
            <PreviewStage code={SKELETON_EXAMPLES.posterCard}>
              <div className="flex w-44 flex-col gap-2.5">
                <Skeleton className="aspect-[2/3] w-full rounded-[var(--radius-card)]" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection id="list-row" title="List Rows" level={3}>
            <PreviewStage code={SKELETON_EXAMPLES.listRow}>
              <div className="flex w-full max-w-md flex-col gap-3.5">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 shrink-0 rounded-full" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-3.5 w-2/3" />
                    <Skeleton className="h-3 w-2/5" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 shrink-0 rounded-full" />
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="text-block"
            title="Text Block"
            level={3}
            description="All skeleton nodes share a viewport-wide linear shimmer phase so multi-line placeholders flow in unison, and automatically pause under `prefers-reduced-motion: reduce`."
          >
            <PreviewStage code={SKELETON_EXAMPLES.textBlock}>
              <div className="flex w-full max-w-md flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="`Skeleton` forwards all attributes of the native `<div>` element."
      >
        <ApiTable title="Skeleton" rows={SKELETON_API_ROWS} />
      </DocSection>
    </>
  );
}
