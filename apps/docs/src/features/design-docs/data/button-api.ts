import type { ApiRow } from "@/features/design-docs/components/api-table";

export const BUTTON_API_ROWS: readonly ApiRow[] = [
  {
    prop: "variant",
    type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "glass"',
    defaultValue: '"default"',
    description:
      "Visual variant; `glass` is for top-level floating surfaces only and must not be nested inside frosted-glass containers.",
  },
  {
    prop: "size",
    type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
    defaultValue: '"default"',
    description: "Size preset with four text heights (`28px`, `32px`, `36px`, `44px`) and matching square icon sizes.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS classes; use `rounded-full` for pill or circular shapes.",
  },
  {
    prop: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Loading state; shows a spinner, sets `aria-busy`, and preserves keyboard focus.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disabled state; combine with `focusableWhenDisabled` to use `aria-disabled` instead.",
  },
  {
    prop: "focusableWhenDisabled",
    type: "boolean",
    defaultValue: "false",
    description: "Keeps the button keyboard-focusable when disabled while blocking clicks, Enter, and Space.",
  },
  {
    prop: "render",
    type: "ReactElement | (props, state) => ReactElement",
    defaultValue: "—",
    description: "Base UI polymorphic render prop; pass `nativeButton={false}` when rendering as a non-button element such as a link.",
  },
  {
    prop: "nativeButton",
    type: "boolean",
    defaultValue: "true",
    description: "Indicates whether the rendered target is a native `<button>`; set to `false` when replacing with `<a>` or `Link` via `render`.",
  },
  {
    prop: "type",
    type: '"button" | "submit" | "reset"',
    defaultValue: '"button"',
    description: "Native button type; defaults to `button`.",
  },
];
