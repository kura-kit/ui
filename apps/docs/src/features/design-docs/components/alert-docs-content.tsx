import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { ALERT_EXAMPLES } from "@/features/design-docs/data/alert-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@kura-kit/ui/alert";
import { Button } from "@kura-kit/ui/button";

const ALERT_API_ROWS: readonly ApiRow[] = [
  {
    prop: "variant",
    type: '"default" | "info" | "success" | "warning" | "destructive"',
    defaultValue: '"default"',
    description:
      "Semantic visual variant; all variants use a standard raised solid card surface (not RimGlass) and adapt contrast for light and dark modes.",
  },
  {
    prop: "AlertTitle",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Primary alert heading placed in the second column to the right of the icon and aligned to the first-line baseline.",
  },
  {
    prop: "AlertDescription",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Detailed alert description copy that automatically inherits the secondary text color of the active semantic variant.",
  },
  {
    prop: "AlertAction",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Dedicated right-hand action column for quick buttons or links without overlapping the body text.",
  },
];

export function AlertDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={ALERT_EXAMPLES.hero}>
        <Alert className="max-w-lg">
          <span
            data-icon=""
            className="icon-[material-symbols--info-outline-rounded]"
            aria-hidden="true"
          />
          <AlertTitle>Configuration synced</AlertTitle>
          <AlertDescription>
            All changes are presented on a standard raised solid card surface, suited for inline notices and status banners.
          </AlertDescription>
        </Alert>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/alert">
        <div className="flex flex-col gap-4">
          <CodeBlock code={ALERT_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={ALERT_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="variants"
            title="Semantic Variants"
            level={3}
            description="Includes five solid semantic styles (`default`, `info`, `success`, `warning`, and `destructive`), compatible with `<svg>` elements or icons carrying `data-icon`."
          >
            <PreviewStage code={ALERT_EXAMPLES.variants}>
              <div className="flex w-full max-w-lg flex-col gap-3">
                <Alert>
                  <span
                    data-icon=""
                    className="icon-[material-symbols--terminal-rounded]"
                    aria-hidden="true"
                  />
                  <AlertTitle>Default notice</AlertTitle>
                  <AlertDescription>Used for general feature notes or neutral contextual details.</AlertDescription>
                </Alert>

                <Alert variant="info">
                  <span
                    data-icon=""
                    className="icon-[material-symbols--info-outline-rounded]"
                    aria-hidden="true"
                  />
                  <AlertTitle>Update available</AlertTitle>
                  <AlertDescription>
                    Version v1.2.0 is available with performance improvements and bug fixes.
                  </AlertDescription>
                </Alert>

                <Alert variant="success">
                  <span
                    data-icon=""
                    className="icon-[material-symbols--check-circle-outline-rounded]"
                    aria-hidden="true"
                  />
                  <AlertTitle>Deployment complete</AlertTitle>
                  <AlertDescription>All health checks passed and the service is running normally.</AlertDescription>
                </Alert>

                <Alert variant="warning">
                  <span
                    data-icon=""
                    className="icon-[material-symbols--warning-outline-rounded]"
                    aria-hidden="true"
                  />
                  <AlertTitle>Quota almost reached</AlertTitle>
                  <AlertDescription>
                    You have used 85% of your monthly allowance. Please clean up or upgrade soon.
                  </AlertDescription>
                </Alert>

                <Alert variant="destructive">
                  <span
                    data-icon=""
                    className="icon-[material-symbols--error-outline-rounded]"
                    aria-hidden="true"
                  />
                  <AlertTitle>Connection check failed</AlertTitle>
                  <AlertDescription>
                    Unable to reach the target endpoint. Verify your credentials or network settings and try again.
                  </AlertDescription>
                </Alert>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="action"
            title="With Action"
            level={3}
            description="Use `AlertAction` to place a quick action button on the right."
          >
            <PreviewStage code={ALERT_EXAMPLES.action}>
              <Alert className="max-w-lg">
                <span
                  data-icon=""
                  className="icon-[material-symbols--dark-mode-outline-rounded]"
                  aria-hidden="true"
                />
                <AlertTitle>Dark mode is ready</AlertTitle>
                <AlertDescription>
                  Enable automatic system appearance switching in your preferences.
                </AlertDescription>
                <AlertAction>
                  <Button variant="outline" size="xs">
                    Settings
                  </Button>
                </AlertAction>
              </Alert>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="title-only"
            title="Title Only"
            level={3}
            description="Automatically collapses into a compact single-line banner when `AlertDescription` is omitted."
          >
            <PreviewStage code={ALERT_EXAMPLES.titleOnly}>
              <Alert variant="info" className="max-w-lg">
                <span
                  data-icon=""
                  className="icon-[material-symbols--info-outline-rounded]"
                  aria-hidden="true"
                />
                <AlertTitle>
                  You are in read-only preview mode; some editing actions are temporarily locked.
                </AlertTitle>
              </Alert>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description={'The root element includes `role="alert"` for accessibility. Purely static components can be used directly in React Server Components (RSC).'}
      >
        <ApiTable title="Alert" rows={ALERT_API_ROWS} />
      </DocSection>
    </>
  );
}
