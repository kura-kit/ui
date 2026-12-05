import type { ApiRow } from "@/features/design-docs/components/api-table";

export const ITEM_API_ROWS: readonly ApiRow[] = [
  {
    prop: "variant",
    type: '"default" | "outline" | "muted"',
    defaultValue: '"default"',
    description:
      "Container surface: `default` uses a transparent background; `outline` uses `surface-raised` with a subtly raised hairline border; `muted` uses a soft secondary fill.",
  },
  {
    prop: "size",
    type: '"default" | "sm" | "xs"',
    defaultValue: '"default"',
    description: "Padding and column-gap density, cascading sizing down to `ItemMedia` (image) and `ItemContent`.",
  },
  {
    prop: "render",
    type: "useRender.RenderProp",
    defaultValue: "—",
    description:
      "Base UI-style polymorphic render prop such as `render={<Link href=\"...\" />}` or `render={<button type=\"button\" />}`, automatically enabling link/button hover states and focus rings.",
  },
];

export const ITEM_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "ItemGroup",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      'List container (`role="list"`) that adjusts spacing based on child item `size` and switches to `gap-0` when `ItemSeparator` is present.',
  },
  {
    prop: "ItemSeparator",
    type: "Separator.Props",
    defaultValue: 'orientation="horizontal"',
    description: "Divider built on Base UI `Separator`, rendering `role=\"separator\"` and `aria-orientation`.",
  },
  {
    prop: "ItemMedia (variant)",
    type: '"default" | "icon" | "image"',
    defaultValue: '"default"',
    description:
      "Leading media slot: `default` transparent container, `icon` bare `20px` line-box icon (aligned with the first line of `ItemTitle`), and `image` rounded cropped thumbnail container.",
  },
  {
    prop: "ItemContent",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Primary flex text column (`flex-1 min-w-0`); subsequent adjacent `ItemContent` columns shrink automatically for right-aligned metadata.",
  },
  {
    prop: "ItemTitle",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Item title (clamped to a single line with `line-clamp-1` by default); pairs inline with a `Badge` or status dot.",
  },
  {
    prop: "ItemDescription",
    type: 'ComponentPropsWithRef<"p">',
    defaultValue: "—",
    description: "Secondary description text (clamped to two lines with `line-clamp-2` by default) with built-in underlined inline links and accent hover styling.",
  },
  {
    prop: "ItemActions",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Trailing action slot for buttons, badges, switches, or navigation chevrons.",
  },
  {
    prop: "ItemHeader / ItemFooter",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Full-width (`basis-full`) top or bottom extension slot spanning the item.",
  },
];
