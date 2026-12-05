export const SELECT_EXAMPLES = {
  hero: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";

const FRAMEWORKS = {
  nextjs: "Next.js",
  astro: "Astro",
  remix: "React Router",
  vite: "Vite",
} as const;

export function SelectDemo() {
  return (
    <Select items={FRAMEWORKS}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="nextjs">Next.js</SelectItem>
          <SelectItem value="astro">Astro</SelectItem>
          <SelectItem value="remix">React Router</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,
  importCode: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";`,
  usageCode: `<Select items={{ light: "Light", dark: "Dark", system: "System" }} defaultValue="system">
  <SelectTrigger className="w-44">
    <SelectValue placeholder="Select theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectItem value="light">Light</SelectItem>
      <SelectItem value="dark">Dark</SelectItem>
      <SelectItem value="system">System</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
  sizes: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";

const DENSITY_ITEMS = {
  compact: "Compact View",
  comfortable: "Standard View",
  spacious: "Spacious View",
} as const;

export function SelectSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select items={DENSITY_ITEMS} defaultValue="compact">
        <SelectTrigger size="sm" className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="compact">Compact View</SelectItem>
          <SelectItem value="comfortable">Standard View</SelectItem>
          <SelectItem value="spacious">Spacious View</SelectItem>
        </SelectContent>
      </Select>

      <Select items={DENSITY_ITEMS} defaultValue="comfortable">
        <SelectTrigger size="default" className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="compact">Compact View</SelectItem>
          <SelectItem value="comfortable">Standard View</SelectItem>
          <SelectItem value="spacious">Spacious View</SelectItem>
        </SelectContent>
      </Select>

      <Select items={DENSITY_ITEMS} defaultValue="spacious">
        <SelectTrigger size="lg" className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="compact">Compact View</SelectItem>
          <SelectItem value="comfortable">Standard View</SelectItem>
          <SelectItem value="spacious">Spacious View</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}`,
  groups: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";

const TIMEZONES = {
  shanghai: "China Standard Time (UTC+8)",
  tokyo: "Japan Standard Time (UTC+9)",
  singapore: "Singapore Time (UTC+8)",
  london: "Greenwich Mean Time (UTC+0)",
  berlin: "Central European Time (UTC+1)",
  new_york: "Eastern Time (UTC-5)",
  los_angeles: "Pacific Time (UTC-8)",
} as const;

export function SelectScrollableGroups() {
  return (
    <Select items={TIMEZONES} defaultValue="shanghai">
      <SelectTrigger className="w-64">
        <SelectValue placeholder="Select timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Asia-Pacific</SelectLabel>
          <SelectItem value="shanghai">China Standard Time (UTC+8)</SelectItem>
          <SelectItem value="singapore">Singapore Time (UTC+8)</SelectItem>
          <SelectItem value="tokyo">Japan Standard Time (UTC+9)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe & North America</SelectLabel>
          <SelectItem value="london">Greenwich Mean Time (UTC+0)</SelectItem>
          <SelectItem value="berlin">Central European Time (UTC+1)</SelectItem>
          <SelectItem value="new_york">Eastern Time (UTC-5)</SelectItem>
          <SelectItem value="los_angeles">Pacific Time (UTC-8)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,
  alignItem: `import { Label } from "@kura-kit/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";
import { Switch } from "@kura-kit/ui/switch";
import { useState } from "react";

const FONTS = {
  sans: "Sans-serif (Sans)",
  serif: "Serif (Serif)",
  mono: "Monospace (Mono)",
} as const;

export function SelectAlignItemDemo() {
  const [alignItem, setAlignItem] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <Select items={FONTS} defaultValue="sans">
        <SelectTrigger className="w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={alignItem}>
          <SelectItem value="sans">Sans-serif (Sans)</SelectItem>
          <SelectItem value="serif">Serif (Serif)</SelectItem>
          <SelectItem value="mono">Monospace (Mono)</SelectItem>
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2">
        <Switch
          id="align-item-toggle"
          size="sm"
          checked={alignItem}
          onCheckedChange={setAlignItem}
        />
        <Label htmlFor="align-item-toggle" className="cursor-pointer text-xs text-muted-foreground">
          Align selected item with trigger (enabled by default; disable for dropdown below)
        </Label>
      </div>
    </div>
  );
}`,
  states: `import { Label } from "@kura-kit/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";

export function SelectStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="role-invalid" required>
          Member Role
        </Label>
        <Select>
          <SelectTrigger id="role-invalid" invalid className="w-full" aria-describedby="role-err">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="viewer">Viewer</SelectItem>
            <SelectItem value="editor">Editor</SelectItem>
            <SelectItem value="owner" disabled>
              Organization Owner (Restricted)
            </SelectItem>
          </SelectContent>
        </Select>
        <p id="role-err" className="text-xs text-danger-text">
          Please assign at least one role.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Select disabled items={{ enterprise: "Enterprise Cluster" }} defaultValue="enterprise">
          <SelectTrigger id="region-disabled" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="enterprise">Enterprise Cluster</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}`,
} as const;
