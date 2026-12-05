import type { ApiRow } from "@/features/design-docs/components/api-table";

export const COMBOBOX_API_ROWS: readonly ApiRow[] = [
  {
    prop: "items",
    type: "readonly Item[] | readonly Group<Item>[]",
    defaultValue: "—",
    description:
      "Candidate items (flat array or grouped array with an `items` field), filtered in real time by Base UI to drive `ComboboxList` and `ComboboxEmpty`.",
  },
  {
    prop: "value / defaultValue",
    type: "Value | readonly Value[] | null",
    defaultValue: "—",
    description: "Controlled or uncontrolled selected value; an array when `multiple` is enabled.",
  },
  {
    prop: "onValueChange",
    type: "(value, eventDetails) => void",
    defaultValue: "—",
    description: "Callback fired when the selected value changes.",
  },
  {
    prop: "multiple",
    type: "boolean",
    defaultValue: "false",
    description: "Enables multi-select mode; pair with `ComboboxChips`, `ComboboxChip`, and `ComboboxChipsInput` to render selected tags.",
  },
  {
    prop: "autoHighlight",
    type: "boolean",
    defaultValue: "false",
    description: "Automatically highlights the first matching item while typing so pressing Enter selects it immediately.",
  },
  {
    prop: "disabled / readOnly / required",
    type: "boolean",
    defaultValue: "false",
    description: "Disables, makes read-only, or marks the entire combobox required, automatically syncing the hidden input and trigger state.",
  },
];

export const COMBOBOX_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "ComboboxInput",
    type: 'size?: "sm" | "default" | "lg"; showTrigger?: boolean; showClear?: boolean; variant?: "default" | "floating"',
    defaultValue: 'size="default", showTrigger=true',
    description:
      'Search input group; defaults to the `surface-raised` solid appearance. `variant="floating"` renders a concentric rounded solid search box with a search icon, designed to float inside `ComboboxContent` via its `search` slot.',
  },
  {
    prop: "ComboboxContent",
    type: "side / sideOffset / align / anchor / search",
    defaultValue: 'side="bottom", sideOffset=6',
    description:
      "RimGlass dropdown surface (`rimglass rimglass-rim`); when the `search` slot is provided, the search bar floats at the top of the popup and the list reserves space above and scrolls underneath.",
  },
  {
    prop: "ComboboxList / ComboboxCollection",
    type: "(item, index) => ReactNode",
    defaultValue: "—",
    description: "Scrollable container for filtered results and group item renderer; collapses padding automatically when no items match.",
  },
  {
    prop: "ComboboxItem",
    type: "Combobox.Item.Props",
    defaultValue: "—",
    description: "Individual selectable option with built-in keyboard highlight background and trailing checkmark indicator.",
  },
  {
    prop: "ComboboxEmpty",
    type: "Combobox.Empty.Props",
    defaultValue: "—",
    description: "Empty state message shown when no items match; remains mounted in the DOM for live screen-reader announcements.",
  },
  {
    prop: "ComboboxGroup / ComboboxLabel / ComboboxSeparator",
    type: "Group / GroupLabel / Separator",
    defaultValue: "—",
    description: "Group container, group section heading, and hairline divider.",
  },
  {
    prop: "ComboboxChips / ComboboxChip / ComboboxChipsInput",
    type: "Chips / Chip / Input",
    defaultValue: "—",
    description: "Multi-select tag container, removable pill chips (supporting arrow keys and Backspace deletion), and inline input.",
  },
];
