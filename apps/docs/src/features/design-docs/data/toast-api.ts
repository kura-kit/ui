import type { ApiRow } from "@/features/design-docs/components/api-table";

export const TOAST_API_ROWS: readonly ApiRow[] = [
  {
    prop: "variant",
    type: '"default" | "success" | "warning" | "danger" | "info" | "loading"',
    defaultValue: '"default"',
    description:
      "Visual style; `default` and `loading` use neutral RimGlass, while semantic variants enable `rimglass-tint-*` hue-matched rim refraction.",
  },
  {
    prop: "title",
    type: "ReactNode",
    defaultValue: "—",
    description: "Primary toast heading.",
  },
  {
    prop: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Optional secondary description text.",
  },
  {
    prop: "action",
    type: "{ label: string; onClick: (id?: string) => void }",
    defaultValue: "—",
    description: "Trailing single-step action button; reusing `id` in the callback transitions the toast in place.",
  },
  {
    prop: "duration",
    type: "number",
    defaultValue: "3800",
    description:
      "Auto-dismiss delay in milliseconds; persists indefinitely for `loading` or `Infinity`, and pauses on pointer hover or focus.",
  },
  {
    prop: "dismissible",
    type: "boolean",
    defaultValue: "true",
    description: "Whether to show the close button; hidden by default in the `loading` state.",
  },
];

export const TOASTER_API_ROWS: readonly ApiRow[] = [
  {
    prop: "maxVisible",
    type: "number",
    defaultValue: "3",
    description: "Maximum number of stacked toasts visible at once; extra toasts queue up and enter automatically as slots free up.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS classes on the viewport container for adjusting inset margins or z-index.",
  },
];
