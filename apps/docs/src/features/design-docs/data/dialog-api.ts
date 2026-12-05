import type { ApiRow } from "@/features/design-docs/components/api-table";

export const DIALOG_API_ROWS: readonly ApiRow[] = [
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
    description: "Callback fired on open or close; event details indicate the dismissal reason (backdrop click, Escape key, close button, etc.).",
  },
  {
    prop: "modal",
    type: 'boolean | "trap-focus"',
    defaultValue: "true",
    description: "Modal behavior: locks page scroll and traps keyboard focus within the dialog by default.",
  },
  {
    prop: "disablePointerDismissal",
    type: "boolean",
    defaultValue: "false",
    description: "When `true`, clicking the backdrop overlay does not automatically close the dialog.",
  },
];

export const DIALOG_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "DialogTrigger",
    type: "Dialog.Trigger.Props",
    defaultValue: "—",
    description: "Trigger that opens the dialog; supports composing existing button primitives via `render={<Button />}`.",
  },
  {
    prop: "DialogContent (showCloseButton)",
    type: "boolean",
    defaultValue: "true",
    description:
      "RimGlass modal panel (`rimglass rimglass-rim`) with built-in Portal, backdrop scrim, and nested stacking depth; pass `showCloseButton={false}` to hide the top-right close button.",
  },
  {
    prop: "DialogHeader / DialogFooter",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description:
      "Header area and footer action bar; `DialogFooter` supports `showCloseButton` to automatically render an outline close button on the left.",
  },
  {
    prop: "DialogTitle / DialogDescription",
    type: "Dialog.Title.Props / Dialog.Description.Props",
    defaultValue: "—",
    description: "Accessible title and description slots automatically wired to `aria-labelledby` and `aria-describedby`.",
  },
  {
    prop: "DialogClose",
    type: "Dialog.Close.Props",
    defaultValue: "—",
    description: "Close trigger; supports composing custom buttons via `render={<Button variant=\"outline\" />}`.",
  },
];
