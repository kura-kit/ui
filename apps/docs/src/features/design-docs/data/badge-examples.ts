export const BADGE_EXAMPLES = {
  hero: `import { Badge } from "@kura-kit/ui/badge";

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Error</Badge>
    </div>
  );
}`,
  importCode: `import { Badge } from "@kura-kit/ui/badge";`,
  usageCode: `<Badge variant="outline">v1.0.0</Badge>`,
  variants: `import { Badge } from "@kura-kit/ui/badge";

export function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="glass">RimGlass</Badge>
    </div>
  );
}`,
  semantic: `import { Badge } from "@kura-kit/ui/badge";

export function BadgeSemantic() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">Running</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Failed</Badge>
      <Badge variant="info">Synced</Badge>
    </div>
  );
}`,
  withIcon: `import { Badge } from "@kura-kit/ui/badge";

export function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success">
        <span
          data-icon="inline-start"
          className="icon-[material-symbols--verified-rounded] size-3.5"
          aria-hidden="true"
        />
        Verified
      </Badge>
      <Badge variant="outline">
        External Docs
        <span
          data-icon="inline-end"
          className="icon-[material-symbols--arrow-outward-rounded] size-3.5"
          aria-hidden="true"
        />
      </Badge>
    </div>
  );
}`,
  counter: `import { Badge } from "@kura-kit/ui/badge";

export function BadgeCounter() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge className="h-5 min-w-5 px-1.5 tabular-nums">8</Badge>
      <Badge variant="secondary" className="h-5 min-w-5 px-1.5 tabular-nums">
        99+
      </Badge>
      <Badge variant="destructive" className="h-5 min-w-5 px-1.5 tabular-nums">
        20+
      </Badge>
    </div>
  );
}`,
  asLink: `import Link from "next/link";
import { Badge } from "@kura-kit/ui/badge";

export function BadgeAsLink() {
  return (
    <Badge
      variant="outline"
      render={<Link href="/colors" />}
      className="rimglass-interactive hover:bg-surface-muted/60"
    >
      View Color Tokens
      <span
        data-icon="inline-end"
        className="icon-[material-symbols--arrow-outward-rounded] size-3.5"
        aria-hidden="true"
      />
    </Badge>
  );
}`,
} as const;
