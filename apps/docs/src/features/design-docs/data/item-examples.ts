export const ITEM_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@kura-kit/ui/item";

export function ItemDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Automatic Backups</ItemTitle>
          <ItemDescription>
            Automatically back up workspace data daily and retain the last 7 days of history.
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
          <ItemTitle>Your profile has been verified</ItemTitle>
        </ItemContent>
        <ItemActions>
          <span
            className="icon-[material-symbols--chevron-right-rounded] size-4 text-muted-foreground"
            aria-hidden="true"
          />
        </ItemActions>
      </Item>
    </div>
  );
}`,
  importCode: `import {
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
} from "@kura-kit/ui/item";`,
  usageCode: `<Item variant="outline">
  <ItemMedia variant="icon">
    <span data-icon="" className="icon-[material-symbols--tune-rounded] size-4" aria-hidden="true" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>System Notifications</ItemTitle>
    <ItemDescription>Send alerts when tasks finish or statuses change.</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="outline" size="sm">Adjust</Button>
  </ItemActions>
</Item>`,
  variants: `<div className="flex w-full max-w-md flex-col gap-3">
  <Item>
    <ItemContent>
      <ItemTitle>Default</ItemTitle>
      <ItemDescription>Borderless transparent container for embedding inside existing cards or panels.</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button variant="outline" size="sm">View</Button>
    </ItemActions>
  </Item>
  <Item variant="outline">
    <ItemContent>
      <ItemTitle>Outline</ItemTitle>
      <ItemDescription>Subtly raised hairline border (surface-raised) for standalone row cards.</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button variant="outline" size="sm">View</Button>
    </ItemActions>
  </Item>
  <Item variant="muted">
    <ItemContent>
      <ItemTitle>Muted</ItemTitle>
      <ItemDescription>Soft secondary background fill to distinguish helper notes or read-only info.</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button variant="outline" size="sm">View</Button>
    </ItemActions>
  </Item>
</div>`,
  sizes: `<div className="flex w-full max-w-md flex-col gap-3">
  <Item variant="outline">
    <ItemContent>
      <ItemTitle>Default Density</ItemTitle>
      <ItemDescription>Standard settings items and resource lists.</ItemDescription>
    </ItemContent>
    <ItemActions>
      <Button variant="outline" size="sm">Action</Button>
    </ItemActions>
  </Item>
  <Item variant="outline" size="sm">
    <ItemMedia variant="icon">
      <span data-icon="" className="icon-[material-symbols--check-circle-outline-rounded] size-4" aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Small Compact Density</ItemTitle>
    </ItemContent>
    <ItemActions>
      <span className="icon-[material-symbols--chevron-right-rounded] size-4 text-muted-foreground" aria-hidden="true" />
    </ItemActions>
  </Item>
  <Item variant="outline" size="xs">
    <ItemMedia>
      <span className="icon-[material-symbols--bolt-rounded] size-4 text-accent-text" aria-hidden="true" />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Extra Small Density</ItemTitle>
    </ItemContent>
  </Item>
</div>`,
  group: `import { Fragment } from "react";
import { Button } from "@kura-kit/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@kura-kit/ui/item";

const ITEMS = [
  { id: "notifications", name: "Notifications", desc: "Manage email and in-app alert frequency" },
  { id: "security", name: "Security & Privacy", desc: "Configure active sessions, passwords, and access" },
  { id: "storage", name: "Storage", desc: "Check quota usage and automatic cleanup rules" },
];

export function ItemGroupDemo() {
  return (
    <ItemGroup className="max-w-md rounded-[var(--radius-card)] surface-raised p-2">
      {ITEMS.map((item, index) => (
        <Fragment key={item.id}>
          <Item size="sm">
            <ItemMedia variant="icon">
              <span data-icon="" className="icon-[material-symbols--tune-rounded] size-4" aria-hidden="true" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{item.name}</ItemTitle>
              <ItemDescription>{item.desc}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="sm">Manage</Button>
            </ItemActions>
          </Item>
          {index < ITEMS.length - 1 ? <ItemSeparator /> : null}
        </Fragment>
      ))}
    </ItemGroup>
  );
}`,
  headerFooter: `<Item variant="outline" className="max-w-md">
  <ItemHeader>
    <span className="text-xs leading-4 font-medium text-muted-foreground">Deployment #104</span>
    <Badge variant="success">Completed</Badge>
  </ItemHeader>
  <ItemContent>
    <ItemTitle>Production Build Release</ItemTitle>
    <ItemDescription>
      Static assets built and CDN edges refreshed. All health checks passed.
    </ItemDescription>
  </ItemContent>
  <ItemFooter>
    <span className="text-xs leading-4 text-subtle-foreground">1.4s · 2m ago</span>
    <Button variant="outline" size="xs">View Logs</Button>
  </ItemFooter>
</Item>`,
  asLink: `import Link from "next/link";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@kura-kit/ui/item";

export function ItemLinkDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Item variant="outline" render={<Link href="/colors" />}>
        <ItemContent>
          <ItemTitle>Explore Colors & Design Tokens</ItemTitle>
          <ItemDescription>Browse RimGlass and semantic color variables.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <span className="icon-[material-symbols--arrow-outward-rounded] size-4 text-muted-foreground" aria-hidden="true" />
        </ItemActions>
      </Item>
    </div>
  );
}`,
} as const;
