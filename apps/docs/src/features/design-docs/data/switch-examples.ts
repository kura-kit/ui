export const SWITCH_EXAMPLES = {
  hero: `import { Label } from "@kura-kit/ui/label";
import { Switch } from "@kura-kit/ui/switch";

export function SwitchDemo() {
  return (
    <div className="flex items-center gap-2.5">
      <Switch id="airplane-mode" defaultChecked />
      <Label htmlFor="airplane-mode" className="cursor-pointer">
        Airplane Mode
      </Label>
    </div>
  );
}`,
  importCode: `import { Switch } from "@kura-kit/ui/switch";`,
  usageCode: `<Switch defaultChecked onCheckedChange={(checked) => {}} />`,
  sizes: `import { Label } from "@kura-kit/ui/label";
import { Switch } from "@kura-kit/ui/switch";

export function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Label className="cursor-pointer gap-2 text-xs">
        <Switch size="sm" defaultChecked />
        <span>Small</span>
      </Label>
      <Label className="cursor-pointer gap-2">
        <Switch size="default" defaultChecked />
        <span>Default</span>
      </Label>
      <Label className="cursor-pointer gap-2">
        <Switch size="lg" defaultChecked />
        <span>Large</span>
      </Label>
    </div>
  );
}`,
  controlled: `import { Label } from "@kura-kit/ui/label";
import { Switch } from "@kura-kit/ui/switch";
import { useState } from "react";

export function SwitchControlled() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border p-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="auto-sync" className="cursor-pointer">
          Background Auto-Sync
        </Label>
        <span className="text-xs text-muted-foreground">
          Status: {enabled ? "On" : "Off"}
        </span>
      </div>
      <Switch
        id="auto-sync"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
    </div>
  );
}`,
  states: `import { Label } from "@kura-kit/ui/label";
import { Switch } from "@kura-kit/ui/switch";

export function SwitchStates() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <Switch id="switch-invalid" invalid />
        <Label htmlFor="switch-invalid" className="cursor-pointer">
          Invalid
        </Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="switch-disabled-off" disabled />
        <Label htmlFor="switch-disabled-off">Disabled off</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="switch-disabled-on" disabled defaultChecked />
        <Label htmlFor="switch-disabled-on">Disabled on</Label>
      </div>
    </div>
  );
}`,
} as const;
