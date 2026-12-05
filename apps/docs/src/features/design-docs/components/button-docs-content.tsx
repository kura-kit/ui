"use client";

import Link from "next/link";
import { ApiTable } from "@/features/design-docs/components/api-table";
import { ButtonPlayground } from "@/features/design-docs/components/button-playground";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { BUTTON_API_ROWS } from "@/features/design-docs/data/button-api";
import { BUTTON_EXAMPLES } from "@/features/design-docs/data/button-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";

export function ButtonDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={BUTTON_EXAMPLES.hero}>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline">Button</Button>
          <Button variant="outline" size="icon" aria-label="Create new">
            <span
              className="icon-[material-symbols--add-rounded] size-4.5"
              aria-hidden="true"
            />
          </Button>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/button">
        <div className="flex flex-col gap-4">
          <CodeBlock code={BUTTON_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={BUTTON_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="variants"
            title="Variants"
            level={3}
            description="Provides seven variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`, and top-layer floating `glass`. Never nest `glass` inside another frosted-glass container."
          >
            <PreviewStage code={BUTTON_EXAMPLES.variants}>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
                <Button variant="glass">RimGlass</Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="size"
            title="Sizes"
            level={3}
            description="Offers four height presets (`xs` 28px, `sm` 32px, `default` 36px, and `lg` 44px) along with matching square icon sizes."
          >
            <PreviewStage code={BUTTON_EXAMPLES.size}>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button size="xs" variant="outline">Extra Small</Button>
                  <Button size="icon-xs" variant="outline" aria-label="Open">
                    <span className="icon-[material-symbols--arrow-outward-rounded] size-3.5" aria-hidden="true" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">Small</Button>
                  <Button size="icon-sm" variant="outline" aria-label="Open">
                    <span className="icon-[material-symbols--arrow-outward-rounded] size-4" aria-hidden="true" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline">Default</Button>
                  <Button size="icon" variant="outline" aria-label="Open">
                    <span className="icon-[material-symbols--arrow-outward-rounded] size-4.5" aria-hidden="true" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="lg" variant="outline">Large</Button>
                  <Button size="icon-lg" variant="outline" aria-label="Open">
                    <span className="icon-[material-symbols--arrow-outward-rounded] size-5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="icon"
            title="Icon-Only Buttons"
            level={3}
            description="Always provide an explicit `aria-label` when using `icon`, `icon-xs`, `icon-sm`, or `icon-lg` for screen reader accessibility."
          >
            <PreviewStage code={BUTTON_EXAMPLES.icon}>
              <div className="flex items-center gap-2.5">
                <Button variant="outline" size="icon-sm" aria-label="Back">
                  <span
                    className="icon-[material-symbols--arrow-back-rounded] size-4"
                    aria-hidden="true"
                  />
                </Button>
                <Button variant="outline" size="icon" aria-label="Bookmark">
                  <span
                    className="icon-[material-symbols--bookmark-outline-rounded] size-4.5"
                    aria-hidden="true"
                  />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full"
                  aria-label="Share"
                >
                  <span
                    className="icon-[material-symbols--ios-share-rounded] size-4.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-icon"
            title="With Icon"
            level={3}
            description='Add `data-icon="inline-start"` or `data-icon="inline-end"` to icon elements to automatically adjust padding on the icon side.'
          >
            <PreviewStage code={BUTTON_EXAMPLES.withIcon}>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline">
                  <span
                    data-icon="inline-start"
                    className="icon-[material-symbols--add-rounded] size-4"
                    aria-hidden="true"
                  />
                  New project
                </Button>
                <Button>
                  Next step
                  <span
                    data-icon="inline-end"
                    className="icon-[material-symbols--arrow-forward-rounded] size-4"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="rounded"
            title="Pill Shape"
            level={3}
            description='Apply `className="rounded-full"` to turn any size or variant into a pill button.'
          >
            <PreviewStage code={BUTTON_EXAMPLES.rounded}>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Scroll up"
                >
                  <span
                    className="icon-[material-symbols--arrow-upward-rounded] size-4.5"
                    aria-hidden="true"
                  />
                </Button>
                <Button className="rounded-full">Primary Pill</Button>
                <Button variant="glass" size="lg" className="rounded-full">
                  Liquid Glass Pill
                </Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Loading & Disabled"
            level={3}
            description="`loading` displays a spinner while preserving focus; `focusableWhenDisabled` uses `aria-disabled` instead of native disabling."
          >
            <PreviewStage code={BUTTON_EXAMPLES.states}>
              <div className="flex flex-wrap items-center gap-3">
                <Button loading>Saving</Button>
                <Button variant="outline" size="icon" loading aria-label="Loading" />
                <Button variant="outline" disabled>
                  Native Disabled
                </Button>
                <Button variant="outline" disabled focusableWhenDisabled>
                  Focusable Disabled
                </Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="as-link"
            title="Render as Link"
            level={3}
            description="Use Base UI's `render` prop with `nativeButton={false}` to render as a router link, or call `buttonVariants()` directly in Server Components."
          >
            <PreviewStage code={BUTTON_EXAMPLES.asLink}>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/colors" />}
              >
                View color palette
              </Button>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="playground"
        title="Playground"
        description="Mix variants, sizes, icon placement, and interactive states in real time to generate the corresponding JSX snippet."
      >
        <ButtonPlayground />
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/button`, and also exports `buttonVariants()` for direct use in Server Components."
      >
        <ApiTable title="Button" rows={BUTTON_API_ROWS} />
      </DocSection>
    </>
  );
}
