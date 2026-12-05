import type { ApiRow } from "@/features/design-docs/components/api-table";

export const DRAWER_API_ROWS: readonly ApiRow[] = [
  {
    prop: "direction",
    type: '"bottom" | "top" | "left" | "right"',
    defaultValue: '"bottom"',
    description:
      "Edge from which the drawer slides in; automatically maps to the corresponding Base UI `swipeDirection` (`down` / `up` / `left` / `right`) for swipe-to-dismiss gestures.",
  },
  {
    prop: "open / defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Controlled or uncontrolled open state.",
  },
  {
    prop: "onOpenChange",
    type: "(open: boolean, eventDetails) => void",
    defaultValue: "—",
    description: "Callback fired when the open state changes; event details distinguish backdrop clicks, Escape key, close buttons, and swipe gestures.",
  },
  {
    prop: "snapPoints",
    type: "Array<number | string>",
    defaultValue: "—",
    description:
      "Native Base UI snap detents (accepts `0–1` viewport fractions or px/rem strings); can be controlled via `snapPoint` and `onSnapPointChange`.",
  },
  {
    prop: "modal",
    type: 'boolean | "trap-focus"',
    defaultValue: "true",
    description: "Modal behavior mode; locks page scrolling and traps focus by default, or pass `false` for a non-modal drawer.",
  },
];

export const DRAWER_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "DrawerTrigger",
    type: "Drawer.Trigger.Props",
    defaultValue: "—",
    description: "Trigger that opens the drawer; supports composing existing button primitives via `render={<Button />}`.",
  },
  {
    prop: "DrawerContent (showHandle / showCloseButton)",
    type: "boolean / boolean",
    defaultValue: "auto for top/bottom / false",
    description:
      "RimGlass drawer panel (`rimglass rimglass-rim`) wrapping Portal, backdrop scrim, and gesture viewport; per the single-glass-layer rule, actions inside the panel use solid or outline buttons.",
  },
  {
    prop: "DrawerHeader / DrawerFooter",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Structural containers pinned to the top and bottom of the drawer while the middle content scrolls independently.",
  },
  {
    prop: "DrawerTitle / DrawerDescription",
    type: "Drawer.Title.Props / Drawer.Description.Props",
    defaultValue: "—",
    description: "Title and description slots automatically bound to `aria-labelledby` and `aria-describedby`.",
  },
  {
    prop: "DrawerClose",
    type: "Drawer.Close.Props",
    defaultValue: "—",
    description: "Close trigger; supports composing a cancel button via `render={<Button variant=\"outline\" />}`.",
  },
];
