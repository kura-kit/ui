import type { ApiRow } from "@/features/design-docs/components/api-table";

export const FIELD_API_ROWS: readonly ApiRow[] = [
  {
    prop: "orientation",
    type: '"vertical" | "horizontal" | "responsive"',
    defaultValue: '"vertical"',
    description:
      "Controls how labels, descriptions, and form controls are arranged: `vertical` stacks them, `horizontal` places them side by side, and `responsive` switches automatically based on the parent `FieldGroup` container width.",
  },
  {
    prop: "invalid / data-invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      'Marks the field as invalid, setting `data-invalid="true"` and styling child `FieldLabel` and error messages accordingly.',
  },
  {
    prop: "disabled / data-disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      'Marks the field as disabled, setting `data-disabled="true"` and automatically dimming child `FieldLabel` and `FieldTitle` elements.',
  },
];

export const FIELD_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "FieldSet",
    type: 'ComponentPropsWithRef<"fieldset">',
    defaultValue: "—",
    description: "Semantic `<fieldset>` container for grouping related fields under a shared topic.",
  },
  {
    prop: "FieldLegend (variant)",
    type: '"legend" | "label"',
    defaultValue: '"legend"',
    description:
      "`<legend>` heading for `FieldSet`; `legend` uses `text-base` while `label` matches field label sizing (`text-sm`).",
  },
  {
    prop: "FieldGroup",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      "Vertical field stack with a built-in `@container/field-group` container query context for `responsive` layouts and tightened spacing for checkbox groups.",
  },
  {
    prop: "FieldContent",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      "Groups `FieldLabel` / `FieldTitle` and `FieldDescription` into a dedicated text column in horizontal or responsive layouts.",
  },
  {
    prop: "FieldLabel",
    type: "LabelProps",
    defaultValue: "—",
    description:
      "Field label built on `Label` with `required` indicator support; automatically switches to clickable Choice Card styling when wrapping a nested `Field`.",
  },
  {
    prop: "FieldTitle",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Non-`<label>` title text for choice cards or composite fields, sharing font size and line height with `FieldLabel`.",
  },
  {
    prop: "FieldDescription",
    type: 'ComponentPropsWithRef<"p">',
    defaultValue: "—",
    description: "Helper text that adapts spacing when placed directly after `FieldLegend` and includes styled inline links.",
  },
  {
    prop: "FieldSeparator",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      "Section divider built on Base UI `Separator`; switches to a centered text divider with hairlines on both sides when `children` is provided.",
  },
  {
    prop: "FieldError (errors)",
    type: "ReadonlyArray<{ message?: string } | undefined>",
    defaultValue: "—",
    description:
      'Validation error message (`role="alert"`); accepts direct `children` or an `errors` array from form libraries, deduplicating messages and rendering a bulleted list when multiple errors exist.',
  },
];
