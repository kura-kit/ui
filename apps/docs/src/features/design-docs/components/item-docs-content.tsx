import Link from "next/link";
import { Fragment } from "react";
import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  ITEM_API_ROWS,
  ITEM_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/item-api";
import { ITEM_EXAMPLES } from "@/features/design-docs/data/item-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@kura-kit/ui/item";

const DEMO_ITEMS = [
  { id: "notifications", name: "Notifications", desc: "Manage email and in-app alert frequency" },
  { id: "security", name: "Security & Privacy", desc: "Configure signed-in devices, passwords, and access" },
  { id: "storage", name: "Storage", desc: "View quota usage and automatic cleanup policies" },
] as const;

export function ItemDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={ITEM_EXAMPLES.hero}>
        <div className="flex w-full max-w-md flex-col gap-3">
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Automatic Backups</ItemTitle>
              <ItemDescription>
                Automatically backs up current workspace data daily and retains the last 7 days of history.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                Configure
              </Button>
            </ItemActions>
          </Item>

          <Item variant="outline" size="sm" render={<a href="#examples" />}>
            <ItemMedia variant="icon">
              <span
                data-icon=""
                className="icon-[material-symbols--verified-outline-rounded] size-4"
                aria-hidden="true"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Account profile verified</ItemTitle>
            </ItemContent>
            <ItemActions>
              <span
                className="icon-[material-symbols--chevron-right-rounded] size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </ItemActions>
          </Item>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/item">
        <div className="flex flex-col gap-4">
          <CodeBlock code={ITEM_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={ITEM_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="variants"
            title="Variants"
            level={3}
            description="Supports three container styles: `default` (transparent), `outline` (raised hairline border), and `muted` (subtle fill)."
          >
            <PreviewStage code={ITEM_EXAMPLES.variants}>
              <div className="flex w-full max-w-md flex-col gap-3">
                <Item>
                  <ItemContent>
                    <ItemTitle>Default</ItemTitle>
                    <ItemDescription>
                      Borderless transparent background, ideal for embedding inside existing cards or panels.
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </ItemActions>
                </Item>
                <Item variant="outline">
                  <ItemContent>
                    <ItemTitle>Outline</ItemTitle>
                    <ItemDescription>
                      Raised hairline border (`surface-raised`), suited for standalone row cards.
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </ItemActions>
                </Item>
                <Item variant="muted">
                  <ItemContent>
                    <ItemTitle>Muted</ItemTitle>
                    <ItemDescription>
                      Lightweight secondary surface fill to distinguish helper notes and read-only info.
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </ItemActions>
                </Item>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Switch between `default`, `sm`, and `xs` padding densities via `size`."
          >
            <PreviewStage code={ITEM_EXAMPLES.sizes}>
              <div className="flex w-full max-w-md flex-col gap-3">
                <Item variant="outline">
                  <ItemContent>
                    <ItemTitle>Default Density</ItemTitle>
                    <ItemDescription>Standard settings items and resource lists.</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm">
                      Action
                    </Button>
                  </ItemActions>
                </Item>
                <Item variant="outline" size="sm">
                  <ItemMedia variant="icon">
                    <span
                      data-icon=""
                      className="icon-[material-symbols--check-circle-outline-rounded] size-4"
                      aria-hidden="true"
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Small Compact Density</ItemTitle>
                  </ItemContent>
                  <ItemActions>
                    <span
                      className="icon-[material-symbols--chevron-right-rounded] size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </ItemActions>
                </Item>
                <Item variant="outline" size="xs">
                  <ItemMedia>
                    <span
                      className="icon-[material-symbols--bolt-rounded] size-4 text-accent-text"
                      aria-hidden="true"
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Extra Small Micro Density</ItemTitle>
                  </ItemContent>
                </Item>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="group"
            title="Group & Separator"
            level={3}
            description="Wrap multiple `Item` elements in `ItemGroup` with `ItemSeparator` between them; the container automatically tightens row spacing."
          >
            <PreviewStage code={ITEM_EXAMPLES.group}>
              <ItemGroup className="max-w-md rounded-[var(--radius-card)] surface-raised p-2">
                {DEMO_ITEMS.map((item, index) => (
                  <Fragment key={item.id}>
                    <Item size="sm">
                      <ItemMedia variant="icon">
                        <span
                          data-icon=""
                          className="icon-[material-symbols--tune-rounded] size-4"
                          aria-hidden="true"
                        />
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>{item.name}</ItemTitle>
                        <ItemDescription>{item.desc}</ItemDescription>
                      </ItemContent>
                      <ItemActions>
                        <Button variant="ghost" size="sm">
                          Manage
                        </Button>
                      </ItemActions>
                    </Item>
                    {index < DEMO_ITEMS.length - 1 ? <ItemSeparator /> : null}
                  </Fragment>
                ))}
              </ItemGroup>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="header-footer"
            title="Header & Footer Slots"
            level={3}
            description="Use `ItemHeader` and `ItemFooter` to span full-width metadata bars or secondary actions above and below an item."
          >
            <PreviewStage code={ITEM_EXAMPLES.headerFooter}>
              <Item variant="outline" className="max-w-md">
                <ItemHeader>
                  <span className="text-xs leading-4 font-medium text-muted-foreground">
                    Deployment #104
                  </span>
                  <Badge variant="success">Completed</Badge>
                </ItemHeader>
                <ItemContent>
                  <ItemTitle>Production Build & Release</ItemTitle>
                  <ItemDescription>
                    Static assets built and CDN edge nodes refreshed; all health checks passed.
                  </ItemDescription>
                </ItemContent>
                <ItemFooter>
                  <span className="text-xs leading-4 text-subtle-foreground">
                    Duration 1.4s · 2m ago
                  </span>
                  <Button variant="outline" size="xs">
                    View Logs
                  </Button>
                </ItemFooter>
              </Item>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="as-link"
            title="Polymorphic Link Rendering"
            level={3}
            description="Use the Base UI `render` prop to render the entire row as a `<Link>` or `<button>`, automatically receiving hover fill, border highlight, and keyboard focus ring."
          >
            <PreviewStage code={ITEM_EXAMPLES.asLink}>
              <div className="flex w-full max-w-md flex-col gap-3">
                <Item variant="outline" render={<Link href="/colors" />}>
                  <ItemContent>
                    <ItemTitle>Explore Color Palette & Tokens</ItemTitle>
                    <ItemDescription>
                      Inspect RimGlass materials and semantic color variables.
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <span
                      className="icon-[material-symbols--arrow-outward-rounded] size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </ItemActions>
                </Item>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Except when passing `render` or using `ItemSeparator`, all subcomponents can be composed directly in Server Components (RSC) with zero client overhead."
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="Item" rows={ITEM_API_ROWS} />
          <ApiTable title="Subcomponents" rows={ITEM_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
