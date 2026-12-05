import Link from "next/link";
import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { BADGE_API_ROWS } from "@/features/design-docs/data/badge-api";
import { BADGE_EXAMPLES } from "@/features/design-docs/data/badge-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Badge } from "@kura-kit/ui/badge";

export function BadgeDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={BADGE_EXAMPLES.hero}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/badge">
        <div className="flex flex-col gap-4">
          <CodeBlock code={BADGE_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={BADGE_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="variants"
            title="Variants"
            level={3}
            description="Switch between six structural appearances via `variant`: `default`, `secondary`, `outline`, `ghost`, `destructive`, and top-layer floating `glass`."
          >
            <PreviewStage code={BADGE_EXAMPLES.variants}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Primary</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="ghost">Ghost</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="glass">RimGlass</Badge>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="semantic"
            title="Semantic States"
            level={3}
            description="Includes four semantic container variants (`success`, `warning`, `danger`, and `info`) that maintain readable contrast in both light and dark modes."
          >
            <PreviewStage code={BADGE_EXAMPLES.semantic}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success">Running</Badge>
                <Badge variant="warning">Pending</Badge>
                <Badge variant="danger">Failed</Badge>
                <Badge variant="info">Synced</Badge>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-icon"
            title="With Icon"
            level={3}
            description='Add `data-icon="inline-start"` or `data-icon="inline-end"` on leading or trailing icons to tighten padding on the icon side.'
          >
            <PreviewStage code={BADGE_EXAMPLES.withIcon}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success">
                  <span
                    data-icon="inline-start"
                    className="icon-[material-symbols--verified-rounded] size-3.5"
                    aria-hidden="true"
                  />
                  Verified
                </Badge>
                <Badge variant="outline">
                  External docs
                  <span
                    data-icon="inline-end"
                    className="icon-[material-symbols--arrow-outward-rounded] size-3.5"
                    aria-hidden="true"
                  />
                </Badge>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="counter"
            title="Numeric Counter"
            level={3}
            description="Pair with `tabular-nums` and minimum width/height utilities to display numeric counters."
          >
            <PreviewStage code={BADGE_EXAMPLES.counter}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="h-5 min-w-5 px-1.5 tabular-nums">8</Badge>
                <Badge variant="secondary" className="h-5 min-w-5 px-1.5 tabular-nums">
                  99+
                </Badge>
                <Badge variant="destructive" className="h-5 min-w-5 px-1.5 tabular-nums">
                  20+
                </Badge>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="as-link"
            title="Render as Link"
            level={3}
            description="Use Base UI's `render` prop to compose badge styles onto a `Link` or native `<a>` element."
          >
            <PreviewStage code={BADGE_EXAMPLES.asLink}>
              <Badge
                variant="outline"
                render={<Link href="/colors" />}
                className="rimglass-interactive hover:bg-surface-muted/60"
              >
                View color tokens
                <span
                  data-icon="inline-end"
                  className="icon-[material-symbols--arrow-outward-rounded] size-3.5"
                  aria-hidden="true"
                />
              </Badge>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="In addition to the props below, `Badge` forwards all standard HTML attributes for a native `<span>` element."
      >
        <ApiTable title="Badge" rows={BADGE_API_ROWS} />
      </DocSection>
    </>
  );
}
