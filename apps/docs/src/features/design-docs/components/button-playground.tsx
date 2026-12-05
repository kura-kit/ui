"use client";

import { useState } from "react";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@kura-kit/ui/button";
import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

type IconPosition = "none" | "inline-start" | "inline-end";

const VARIANTS: readonly ButtonVariant[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
  "glass",
];

const SIZES: readonly ButtonSize[] = [
  "xs",
  "sm",
  "default",
  "lg",
  "icon-xs",
  "icon-sm",
  "icon",
  "icon-lg",
];

const ICON_POSITIONS: readonly IconPosition[] = [
  "none",
  "inline-start",
  "inline-end",
];

function OptionRow<T extends string>({
  label,
  options,
  value,
  onChange,
  formatLabel,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  formatLabel?: (opt: T) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-12 shrink-0 text-xs text-subtle-foreground">{label}</span>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((opt) => {
          const active = opt === value;
          return (
            <Button
              key={opt}
              size="xs"
              variant={active ? "default" : "outline"}
              aria-pressed={active}
              onClick={() => onChange(opt)}
              className={formatLabel ? undefined : "font-mono"}
            >
              {formatLabel ? formatLabel(opt) : opt}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

const ICON_LABELS: Record<IconPosition, string> = {
  none: "None",
  "inline-start": "Leading icon",
  "inline-end": "Trailing icon",
};

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [iconPos, setIconPos] = useState<IconPosition>("none");
  const [rounded, setRounded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [focusableWhenDisabled, setFocusableWhenDisabled] = useState(false);

  const isIcon =
    size === "icon-xs" || size === "icon-sm" || size === "icon" || size === "icon-lg";

  const propsList: string[] = [];
  if (variant !== "default") propsList.push(`variant="${variant}"`);
  if (size !== "default") propsList.push(`size="${size}"`);
  if (rounded) propsList.push('className="rounded-full"');
  if (loading) propsList.push("loading");
  if (disabled) propsList.push("disabled");
  if (focusableWhenDisabled) propsList.push("focusableWhenDisabled");

  const propsStr = propsList.length > 0 ? ` ${propsList.join(" ")}` : "";
  const iconEl = (pos?: "inline-start" | "inline-end") =>
    pos
      ? `<span data-icon="${pos}" className="icon-[material-symbols--arrow-forward-rounded] size-4" aria-hidden="true" />`
      : '<span className="icon-[material-symbols--add-rounded] size-4.5" aria-hidden="true" />';

  const snippet = isIcon
    ? `<Button${propsStr} aria-label="Create new">\n  ${iconEl()}\n</Button>`
    : iconPos === "inline-start"
      ? `<Button${propsStr}>\n  ${iconEl("inline-start")}\n  Confirm\n</Button>`
      : iconPos === "inline-end"
        ? `<Button${propsStr}>\n  Confirm\n  ${iconEl("inline-end")}\n</Button>`
        : `<Button${propsStr}>Confirm</Button>`;

  return (
    <div className="flex flex-col gap-3">
      <div className="surface-raised overflow-hidden rounded-[var(--radius-card)]">
        <div className="flex min-h-44 items-center justify-center border-b border-border p-8">
          <Button
            variant={variant}
            size={size}
            loading={loading}
            disabled={disabled}
            focusableWhenDisabled={focusableWhenDisabled}
            aria-label={isIcon ? "Create new" : undefined}
            className={rounded ? "rounded-full" : undefined}
          >
            {isIcon ? (
              <span className="icon-[material-symbols--add-rounded] size-4.5" aria-hidden="true" />
            ) : (
              <>
                {iconPos === "inline-start" ? (
                  <span
                    data-icon="inline-start"
                    className="icon-[material-symbols--add-rounded] size-4"
                    aria-hidden="true"
                  />
                ) : null}
                Confirm
                {iconPos === "inline-end" ? (
                  <span
                    data-icon="inline-end"
                    className="icon-[material-symbols--arrow-forward-rounded] size-4"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            )}
          </Button>
        </div>

        <div className="flex flex-col gap-3.5 p-5">
          <OptionRow label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionRow label="Size" options={SIZES} value={size} onChange={setSize} />
          {!isIcon ? (
            <OptionRow
              label="Icon"
              options={ICON_POSITIONS}
              value={iconPos}
              onChange={setIconPos}
              formatLabel={(opt) => ICON_LABELS[opt]}
            />
          ) : null}

          <div className="flex flex-wrap items-center gap-4 border-t border-border pt-3.5 text-xs">
            <span className="w-12 shrink-0 text-subtle-foreground">State</span>
            {(
              [
                { label: "Pill", checked: rounded, set: setRounded },
                { label: "Loading", checked: loading, set: setLoading },
                { label: "Disabled", checked: disabled, set: setDisabled },
                {
                  label: "Focusable when disabled",
                  checked: focusableWhenDisabled,
                  set: setFocusableWhenDisabled,
                },
              ] as const
            ).map((toggle) => (
              <Label key={toggle.label} className="cursor-pointer text-xs">
                <Checkbox
                  size="sm"
                  checked={toggle.checked}
                  onCheckedChange={toggle.set}
                />
                <span>{toggle.label}</span>
              </Label>
            ))}
          </div>
        </div>
      </div>

      <CodeBlock code={snippet} />
    </div>
  );
}
