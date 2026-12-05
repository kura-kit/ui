import { DocSection } from "@/features/design-docs/components/doc-section";
import { DocText } from "@/features/design-docs/components/doc-text";
import {
  MediaCardRimDemo,
  RimGlassOrthogonalDemo,
  SingleGlassCompareDemo,
} from "@/features/design-docs/components/rimglass-specimens";

export const PRINCIPLES = [
  {
    title: "Headless Accessibility Foundation",
    body: "Interactive components are built on `@base-ui/react`, with built-in keyboard navigation, focus management, hidden form input synchronization, and `render` polymorphic composition.",
  },
  {
    title: "Raised Micro-Surfaces",
    body: "Controls and containers consistently use subtly raised physical surfaces (`surface-raised`) and retina-grade physical hairlines (`--hairline`), avoiding inset shadow wells.",
  },
  {
    title: "Orthogonal Optical Utilities",
    body: "`rimglass` frosted base, `rimglass-rim` uniform inner highlight, `rimglass-tint-*` same-hue refraction, and `rimglass-interactive` press rebound are cleanly decoupled.",
  },
  {
    title: "Dual Integration Modes",
    body: "Import on demand via `@kurakit/ui/*` subpaths, or copy component source directly into your repository for deep customization.",
  },
] as const;

const RADII_ITEMS = [
  { token: "--radius-control", value: "0.625rem · 10px", usage: "Standard controls such as buttons, inputs, and menu items" },
  { token: "--radius-card", value: "0.875rem · 14px", usage: "Media cards, toast notifications, code blocks, and info cards" },
  { token: "--radius-panel", value: "1.125rem · 18px", usage: "Dialogs, drawers, and grouped panels" },
] as const;

export function IntroContent() {
  return (
    <>
      <DocSection
        id="principles"
        title="Architecture & Design Principles"
        description="KuraKit (`@kurakit/ui`) decouples accessible state machines from the optical visual layer, with zero runtime animation script dependencies—all state transitions are driven by native CSS."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="surface-raised flex flex-col gap-1.5 rounded-[var(--radius-card)] p-4"
            >
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                <DocText text={item.body} />
              </p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="rimglass"
        title="RimGlass Orthogonal Material"
        description="`rimglass` glass base, `rimglass-rim` uniform inner highlight, `rimglass-tint-*` same-hue refraction, and `rimglass-interactive` tactile rebound operate independently and compose on demand."
        tag="@utility rimglass*"
      >
        <RimGlassOrthogonalDemo />
      </DocSection>

      <DocSection
        id="single-glass"
        title="Single-Layer Glass Rule"
        description="When an outer container uses `rimglass`, inner child elements may only use solid fills or borderless transparent styles—stacking a second frosted glass layer is prohibited."
      >
        <SingleGlassCompareDemo />
      </DocSection>

      <DocSection
        id="media-cards"
        title="Media Card Rim Layering"
        description="Containers with full-bleed imagery should apply `rimglass` on the outer shell and `rimglass-rim` on a separate overlay above the image, preventing the inner highlight from being occluded."
      >
        <MediaCardRimDemo />
      </DocSection>

      <DocSection
        id="tokens-radii"
        title="Radii & Elevation Scale"
        description="A three-tier radius scale maps to controls, cards, and panels; micro-interactions uniformly use the easing curve `cubic-bezier(0.32, 0.72, 0, 1)`."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {RADII_ITEMS.map((item) => (
            <div
              key={item.token}
              className="surface-raised flex flex-col gap-3 rounded-[var(--radius-card)] p-4"
            >
              <div
                className="h-14 w-full border border-border-strong bg-surface-muted"
                style={{ borderRadius: `var(${item.token})` }}
              />
              <div className="flex flex-col gap-0.5">
                <code className="font-mono text-xs font-medium text-foreground">{item.token}</code>
                <span className="font-mono text-[11px] text-accent-text">{item.value}</span>
                <span className="mt-1 text-xs text-muted-foreground">{item.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </DocSection>
    </>
  );
}
