export const BUTTON_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Create">
        <span
          className="icon-[material-symbols--add-rounded] size-4.5"
          aria-hidden="true"
        />
      </Button>
    </div>
  );
}`,
  importCode: `import { Button } from "@kura-kit/ui/button";`,
  usageCode: `<Button variant="outline">Button</Button>`,
  variants: `import { Button } from "@kura-kit/ui/button";

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button variant="glass">RimGlass</Button>
    </div>
  );
}`,
  size: `import { Button } from "@kura-kit/ui/button";

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <Button size="xs" variant="outline">Extra Small</Button>
        <Button size="icon-xs" variant="outline" aria-label="Open">
          <span className="icon-[material-symbols--arrow-outward-rounded] size-3.5" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline">Small</Button>
        <Button size="icon-sm" variant="outline" aria-label="Open">
          <span className="icon-[material-symbols--arrow-outward-rounded] size-4" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">Default</Button>
        <Button size="icon" variant="outline" aria-label="Open">
          <span className="icon-[material-symbols--arrow-outward-rounded] size-4.5" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button size="lg" variant="outline">Large</Button>
        <Button size="icon-lg" variant="outline" aria-label="Open">
          <span className="icon-[material-symbols--arrow-outward-rounded] size-5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}`,
  icon: `import { Button } from "@kura-kit/ui/button";

export function ButtonIcon() {
  return (
    <div className="flex items-center gap-2.5">
      <Button variant="outline" size="icon-sm" aria-label="Back">
        <span
          className="icon-[material-symbols--arrow-back-rounded] size-4"
          aria-hidden="true"
        />
      </Button>
      <Button variant="outline" size="icon" aria-label="Bookmark">
        <span
          className="icon-[material-symbols--bookmark-outline-rounded] size-4.5"
          aria-hidden="true"
        />
      </Button>
      <Button variant="secondary" size="icon" className="rounded-full" aria-label="Share">
        <span
          className="icon-[material-symbols--ios-share-rounded] size-4.5"
          aria-hidden="true"
        />
      </Button>
    </div>
  );
}`,
  withIcon: `import { Button } from "@kura-kit/ui/button";

export function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline">
        <span
          data-icon="inline-start"
          className="icon-[material-symbols--add-rounded] size-4"
          aria-hidden="true"
        />
        New Project
      </Button>
      <Button>
        Next
        <span
          data-icon="inline-end"
          className="icon-[material-symbols--arrow-forward-rounded] size-4"
          aria-hidden="true"
        />
      </Button>
    </div>
  );
}`,
  rounded: `import { Button } from "@kura-kit/ui/button";

export function ButtonRounded() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" size="icon" className="rounded-full" aria-label="Scroll to top">
        <span
          className="icon-[material-symbols--arrow-upward-rounded] size-4.5"
          aria-hidden="true"
        />
      </Button>
      <Button className="rounded-full">Primary Pill</Button>
      <Button variant="glass" size="lg" className="rounded-full">
        RimGlass Pill
      </Button>
    </div>
  );
}`,
  states: `import { Button } from "@kura-kit/ui/button";

export function ButtonStates() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Saving</Button>
      <Button variant="outline" size="icon" loading aria-label="Loading" />
      <Button variant="outline" disabled>
        Disabled
      </Button>
      <Button variant="outline" disabled focusableWhenDisabled>
        Focusable Disabled
      </Button>
    </div>
  );
}`,
  asLink: `import Link from "next/link";
import { Button } from "@kura-kit/ui/button";

export function ButtonAsLink() {
  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href="/colors" />}
    >
      View Colors
    </Button>
  );
}`,
} as const;
