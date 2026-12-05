import type { ApiRow } from "@/features/design-docs/components/api-table";

export const BADGE_API_ROWS: readonly ApiRow[] = [
  {
    prop: "variant",
    type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "success" | "warning" | "danger" | "info" | "glass"',
    defaultValue: '"default"',
    description:
      "Visual variant; includes six structural styles and four semantic colors (`success`, `warning`, `danger`, `info`). `glass` is for top-level floating surfaces only and must not be nested inside frosted-glass containers.",
  },
  {
    prop: "render",
    type: "ReactElement | (props, state) => ReactElement",
    defaultValue: "—",
    description: "Base UI polymorphic render prop for rendering the badge as a link or another semantic element.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS classes; defaults to full-pill rounding and supports direct overrides via `tailwind-merge`.",
  },
];
