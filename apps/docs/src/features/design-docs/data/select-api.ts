import type { ApiRow } from "@/features/design-docs/components/api-table";

export const SELECT_ROOT_API_ROWS: readonly ApiRow[] = [
  {
    prop: "items",
    type: "Record<string, ReactNode> | ReadonlyArray<{ label: ReactNode; value: Value }>",
    defaultValue: "—",
    description:
      "Mapping of option values to display labels; once provided, `<SelectValue />` can render the matching label even before the popup mounts for the first time.",
  },
  {
    prop: "value / defaultValue",
    type: "Value | null",
    defaultValue: "—",
    description: "Controlled or uncontrolled selected value, managed by Base UI and synced to a hidden `<input>`.",
  },
  {
    prop: "onValueChange",
    type: "(value: Value | null, eventDetails) => void",
    defaultValue: "—",
    description: "Callback fired when the selection changes, receiving the new value and Base UI event details.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the entire select control and sets `data-disabled` on the trigger.",
  },
  {
    prop: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Read-only mode; allows focusing and inspection while preventing selection changes.",
  },
  {
    prop: "name",
    type: "string",
    defaultValue: "—",
    description: "Form field name; renders a hidden native input automatically to support native form submission.",
  },
];

export const SELECT_TRIGGER_API_ROWS: readonly ApiRow[] = [
  {
    prop: "size",
    type: '"sm" | "default" | "lg"',
    defaultValue: '"default"',
    description: "Trigger height preset corresponding to 32px, 36px, and 44px, aligned with `Input` and `Button`.",
  },
  {
    prop: "invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Validation error state; outputs `aria-invalid` and `data-invalid` and immediately renders danger border and focus halo styling.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS classes for the trigger; defaults to `w-fit` and can be sized via `w-48` or `w-full`.",
  },
];

export const SELECT_CONTENT_API_ROWS: readonly ApiRow[] = [
  {
    prop: "alignItemWithTrigger",
    type: "boolean",
    defaultValue: "true",
    description:
      "Aligns the selected item text directly over the trigger on desktop pointer devices by default; set to `false` for a standard dropdown below the trigger.",
  },
  {
    prop: "side",
    type: '"bottom" | "top" | "left" | "right" | "inline-start" | "inline-end"',
    defaultValue: '"bottom"',
    description: "Preferred placement side relative to the trigger in standard dropdown mode.",
  },
  {
    prop: "sideOffset",
    type: "number",
    defaultValue: "6",
    description: "Gap in pixels between the popup and the trigger edge.",
  },
  {
    prop: "align",
    type: '"start" | "center" | "end"',
    defaultValue: '"center"',
    description: "Cross-axis alignment relative to the trigger in standard dropdown mode; centered horizontally by default.",
  },
];
