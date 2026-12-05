export const CHECKBOX_EXAMPLES = {
  hero: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

export function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="terms" defaultChecked />
      <Label htmlFor="terms" className="cursor-pointer">
        Enable auto-save
      </Label>
    </div>
  );
}`,
  importCode: `import { Checkbox } from "@kura-kit/ui/checkbox";`,
  usageCode: `<Checkbox defaultChecked onCheckedChange={(checked) => {}} />`,
  sizes: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

export function CheckboxSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Label className="cursor-pointer gap-2 text-xs">
        <Checkbox size="sm" defaultChecked />
        <span>Small</span>
      </Label>
      <Label className="cursor-pointer gap-2">
        <Checkbox size="default" defaultChecked />
        <span>Default</span>
      </Label>
      <Label className="cursor-pointer gap-2">
        <Checkbox size="lg" defaultChecked />
        <span>Large</span>
      </Label>
    </div>
  );
}`,
  indeterminate: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";
import { useState } from "react";

const ITEMS = ["Email notifications", "Desktop alerts", "Weekly digest"] as const;

export function CheckboxIndeterminate() {
  const [selected, setSelected] = useState([true, false, false]);
  const allChecked = selected.every(Boolean);
  const someChecked = selected.some(Boolean) && !allChecked;

  return (
    <div className="flex flex-col gap-2.5">
      <Label className="cursor-pointer gap-2">
        <Checkbox
          checked={allChecked}
          indeterminate={someChecked}
          onCheckedChange={(next) => setSelected(selected.map(() => next))}
        />
        <span>All notifications</span>
      </Label>
      <div className="flex flex-col gap-2 pl-6">
        {ITEMS.map((item, idx) => (
          <Label key={item} className="cursor-pointer gap-2 font-normal text-muted-foreground">
            <Checkbox
              checked={selected[idx] ?? false}
              onCheckedChange={(next) =>
                setSelected((prev) => prev.map((val, i) => (i === idx ? next : val)))
              }
            />
            <span>{item}</span>
          </Label>
        ))}
      </div>
    </div>
  );
}`,
  states: `import { Checkbox } from "@kura-kit/ui/checkbox";
import { Label } from "@kura-kit/ui/label";

export function CheckboxStates() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-invalid" invalid />
        <Label htmlFor="cb-invalid" className="cursor-pointer">
          Accept terms of service
        </Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-disabled-off" disabled />
        <Label htmlFor="cb-disabled-off">Disabled unchecked</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-disabled-on" disabled defaultChecked />
        <Label htmlFor="cb-disabled-on">Disabled checked</Label>
      </div>
    </div>
  );
}`,
} as const;
