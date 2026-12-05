import Link from "next/link";
import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { EMPTY_EXAMPLES } from "@/features/design-docs/data/empty-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";
import { Input } from "@kura-kit/ui/input";

const EMPTY_API_ROWS: readonly ApiRow[] = [
  {
    prop: "Empty",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      "Root container with centered borderless layout by default; pass `className=\"border\"` for a dashed outline, or `surface-raised border-solid` for a standalone raised card.",
  },
  {
    prop: "EmptyHeader",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Centered header container wrapping visual media, title, and description (`max-w-sm`).",
  },
  {
    prop: "EmptyMedia (variant)",
    type: '"default" | "icon"',
    defaultValue: '"default"',
    description:
      "Visual slot container; `default` suits illustrations or avatars, while `icon` wraps the icon in a `40×40px` raised solid base (`surface-raised`).",
  },
  {
    prop: "EmptyTitle",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Primary heading text for the empty state.",
  },
  {
    prop: "EmptyDescription",
    type: 'ComponentPropsWithRef<"p">',
    defaultValue: "—",
    description: "Supporting description text with built-in underline and accent hover styles for inline links.",
  },
  {
    prop: "EmptyContent",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Bottom action area for primary buttons, inputs, or helpful links.",
  },
];

export function EmptyDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={EMPTY_EXAMPLES.hero}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <span
                className="icon-[material-symbols--folder-open-outline-rounded] size-5"
                aria-hidden="true"
              />
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any projects in this workspace yet. Get started by creating a new project.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button>New project</Button>
              <Button variant="outline">Import template</Button>
            </div>
          </EmptyContent>
        </Empty>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/empty">
        <div className="flex flex-col gap-4">
          <CodeBlock code={EMPTY_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={EMPTY_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="outline"
            title="Dashed Outline"
            level={3}
            description='`Empty` includes `border-dashed` styling—just add `className="border"` to enable a dashed container border.'
          >
            <PreviewStage code={EMPTY_EXAMPLES.outline}>
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <span
                      className="icon-[material-symbols--cloud-upload-outline-rounded] size-5"
                      aria-hidden="true"
                    />
                  </EmptyMedia>
                  <EmptyTitle>No files uploaded</EmptyTitle>
                  <EmptyDescription>
                    Drag and drop files into the dashed area, or click the button below to choose local files.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button variant="outline" size="sm">
                    Choose files
                  </Button>
                </EmptyContent>
              </Empty>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-input"
            title="With Search Input"
            level={3}
            description="Combine `Input` and `Button` inside `EmptyContent`."
          >
            <PreviewStage code={EMPTY_EXAMPLES.withInput}>
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>No matching results</EmptyTitle>
                  <EmptyDescription>
                    Try different keywords or enter a new search query below.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <div className="flex w-full max-w-xs items-center gap-2">
                    <Input placeholder="Enter keywords..." />
                    <Button>Search</Button>
                  </div>
                </EmptyContent>
              </Empty>
            </PreviewStage>
          </DocSection>

          <DocSection id="not-found" title="404 Not Found" level={3}>
            <PreviewStage code={EMPTY_EXAMPLES.notFound}>
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>404 - Page Not Found</EmptyTitle>
                  <EmptyDescription>
                    The page you requested does not exist or has been moved. Check the URL or return to the home page.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <Button render={<Link href="/" />} nativeButton={false}>
                      Back to home
                    </Button>
                    <Button
                      variant="outline"
                      render={<Link href="/usage" />}
                      nativeButton={false}
                    >
                      View docs
                    </Button>
                  </div>
                </EmptyContent>
              </Empty>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="All subcomponents are free of client-side state and can be composed directly in both React Server Components (RSC) and Client Components."
      >
        <ApiTable title="Empty Subcomponents" rows={EMPTY_API_ROWS} />
      </DocSection>
    </>
  );
}
