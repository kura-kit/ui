import type { ApiRow } from "@/features/design-docs/components/api-table";

export const OTP_FIELD_API_ROWS: readonly ApiRow[] = [
  {
    prop: "length",
    type: "number",
    defaultValue: "Required",
    description: "Total number of verification code slots; controls input length, completion detection, and validation attributes.",
  },
  {
    prop: "value / defaultValue",
    type: "string",
    defaultValue: "—",
    description: "Controlled or uncontrolled verification code string.",
  },
  {
    prop: "onValueChange / onValueComplete",
    type: "(value: string, eventDetails) => void",
    defaultValue: "—",
    description: "Callbacks fired when the value changes or all slots are filled, distinguishing keyboard input from full-string paste.",
  },
  {
    prop: "validationType",
    type: '"numeric" | "alpha" | "alphanumeric" | "none"',
    defaultValue: '"numeric"',
    description: "Allowed character set; automatically syncs the mobile virtual keyboard `inputMode`.",
  },
  {
    prop: "normalizeValue",
    type: "(value: string) => string",
    defaultValue: "—",
    description: "Idempotent character normalizer run after stripping whitespace (e.g. converting to uppercase).",
  },
  {
    prop: "mask",
    type: "boolean",
    defaultValue: "false",
    description: "Masks slot characters with password dots when enabled.",
  },
  {
    prop: "size",
    type: '"sm" | "default" | "lg"',
    defaultValue: '"default"',
    description: "Slot square dimensions corresponding to 36px, 40px, and 48px, propagated automatically to all `OTPFieldSlot` children.",
  },
  {
    prop: "invalid / disabled / readOnly / autoSubmit",
    type: "boolean",
    defaultValue: "false",
    description: "Validation error state, disabled, read-only, and automatic form submission upon completion.",
  },
];

export const OTP_FIELD_SUBCOMPONENTS_API_ROWS: readonly ApiRow[] = [
  {
    prop: "OTPFieldGroup (variant)",
    type: '"separated" | "joined"',
    defaultValue: '"separated"',
    description: "Slot group container: `separated` renders spaced individual cards, while `joined` renders a seamlessly connected bar.",
  },
  {
    prop: "OTPFieldSlot / OTPFieldInput",
    type: "OTPField.Input.Props",
    defaultValue: "—",
    description: "Single-character input slot handling auto-advance, backspace retreat, arrow-key navigation, and multi-character paste distribution.",
  },
  {
    prop: "OTPFieldSeparator",
    type: "OTPField.Separator.Props",
    defaultValue: "—",
    description: "Visual divider between slot groups (hidden from assistive tech by default); supports custom separator content.",
  },
];
