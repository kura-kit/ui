import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { DocText } from "@/features/design-docs/components/doc-text";
import { Badge } from "@kura-kit/ui/badge";

const STYLES_CSS_CODE = `@import "tailwindcss";
@import "@kura-kit/ui/styles.css";`;

const LAYOUT_TOASTER_CODE = `import { Toaster } from "@kura-kit/ui/toast";
import type { ReactNode } from "react";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}`;

const IMPORT_SNIPPET = `import { Button } from "@kura-kit/ui/button";`;

const COMPONENT_SNIPPET = `export function ActionToolbar() {
  return (
    <div className="surface-raised flex items-center gap-2 rounded-[var(--radius-panel)] p-4">
      <Button>Save Changes</Button>
      <Button variant="outline">Reset</Button>
    </div>
  );
}`;

const A11Y_ITEMS = [
  {
    media: "prefers-contrast: more",
    behavior: "`--surface-translucent` falls back to opaque `--surface`, disabling backdrop blur and increasing border contrast.",
  },
  {
    media: "prefers-reduced-transparency: reduce",
    behavior: "`--surface-translucent` falls back to opaque `--surface`, sets backdrop blur to `none`, and sets tinted glass fills to `100%`.",
  },
  {
    media: "prefers-reduced-motion: reduce",
    behavior: "`rimglass-interactive` disables transitions and press scaling; `Button`, `Spinner`, and `Switch` automatically turn off translation and rotation animations.",
  },
] as const;

const RULES = [
  {
    ok: true,
    text: "Always reference semantic style tokens such as `bg-surface`, `text-foreground`, and `border-border`; never hardcode color values.",
  },
  {
    ok: true,
    text: "Prefer composing domain components from `@kura-kit/ui` primitives; share link button styles via `buttonVariants()` or the `render` prop.",
  },
  {
    ok: true,
    text: "Use semantic `<button>` or `<a>` elements for interactive controls and preserve `:focus-visible` focus indicators.",
  },
  {
    ok: false,
    text: "Never nest `rimglass` or `variant=\"glass\"` inside an existing `rimglass` container.",
  },
  {
    ok: false,
    text: "Never maintain private glass class constants or hardcoded hex color values in standalone script files.",
  },
] as const;

export function UsageContent() {
  return (
    <>
      <DocSection
        id="installation"
        title="Installation & Setup"
        description="Follow these steps to integrate `@kura-kit/ui` into a React or Next.js project powered by Tailwind CSS v4."
      >
        <ol className="relative ml-3 flex flex-col gap-7 border-l border-border pl-6">
          <li className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                1
              </span>
              <h3 className="text-sm font-semibold text-foreground">Install the package</h3>
            </div>
            <CodeBlock code="pnpm add @kura-kit/ui" language="bash" />
          </li>

          <li className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                2
              </span>
              <h3 className="text-sm font-semibold text-foreground">Import global styles & semantic tokens</h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <DocText text="Import `@kura-kit/ui/styles.css` at the top of your main stylesheet right after `tailwindcss` to register semantic colors, radii, and optical utilities." />
            </p>
            <CodeBlock
              title="src/app/globals.css"
              code={STYLES_CSS_CODE}
              language="css"
            />
          </li>

          <li className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="surface-raised absolute -left-3 inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-foreground"
              >
                3
              </span>
              <h3 className="text-sm font-semibold text-foreground">Mount global toast viewport (optional)</h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              <DocText text="If using `toast()` notifications, mount a single `<Toaster />` at the end of your root layout." />
            </p>
            <CodeBlock
              title="src/app/layout.tsx"
              code={LAYOUT_TOASTER_CODE}
              language="tsx"
            />
          </li>
        </ol>
      </DocSection>

      <DocSection
        id="usage"
        title="On-Demand Imports"
        description="Every component is exported via an isolated subpath, supporting tree-shaking across both Server Components (RSC) and Client Components."
        tag="@kura-kit/ui/*"
      >
        <div className="flex flex-col gap-4">
          <CodeBlock code={IMPORT_SNIPPET} language="tsx" />
          <CodeBlock code={COMPONENT_SNIPPET} language="tsx" />
        </div>
      </DocSection>

      <DocSection
        id="a11y"
        title="Accessibility & Graceful Degradation"
        description="Fallback rules are built directly into `@kura-kit/ui/styles.css`, so application code never needs to duplicate these media queries."
      >
        <div className="surface-raised overflow-x-auto rounded-[var(--radius-card)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/55 text-xs font-medium text-subtle-foreground">
                <th className="px-4 py-2.5">System Media Query</th>
                <th className="px-4 py-2.5">Built-in Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {A11Y_ITEMS.map((item) => (
                <tr key={item.media} className="align-top">
                  <td className="whitespace-nowrap px-4 py-3">
                    <code className="rounded-[5px] bg-accent-subtle/60 px-1.5 py-0.5 font-mono text-xs font-medium text-accent-text">
                      @media ({item.media})
                    </code>
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    <DocText text={item.behavior} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="guidelines"
        title="Engineering Guidelines"
        description="Styling and accessibility conventions to follow when authoring components and pages."
      >
        <ul className="surface-raised flex flex-col gap-2.5 rounded-[var(--radius-card)] p-5">
          {RULES.map((rule) => (
            <li key={rule.text} className="flex items-start gap-2.5 text-sm">
              <Badge
                variant={rule.ok ? "success" : "danger"}
                className="mt-0.5 rounded px-1.5 text-[10px] font-semibold"
              >
                {rule.ok ? "Do" : "Don't"}
              </Badge>
              <span className="leading-relaxed text-muted-foreground">
                <DocText text={rule.text} />
              </span>
            </li>
          ))}
        </ul>
      </DocSection>
    </>
  );
}
