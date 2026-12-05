export interface ColorTokenMeta {
  /** CSS variable name, e.g. --background */
  token: string;
  /** Tailwind v4 semantic class name (optional) */
  twClass?: string;
  /** Default source value (for SSR initial render and reference) */
  source: string;
  /** Whether the token includes alpha transparency (rendered over a checkerboard) */
  translucent?: boolean;
}

export interface ColorTokenGroup {
  id: string;
  title: string;
  description: string;
  tokens: readonly ColorTokenMeta[];
}

export const COLOR_TOKEN_GROUPS: readonly ColorTokenGroup[] = [
  {
    id: "surfaces",
    title: "Surfaces & Canvas",
    description: "Four-step lightness scale for the page canvas, cards, muted panels, and elevated overlays.",
    tokens: [
      { token: "--background", twClass: "bg-background", source: "light-dark(neutral-50, neutral-1000)" },
      { token: "--surface", twClass: "bg-surface", source: "light-dark(neutral-0, neutral-900)" },
      { token: "--surface-muted", twClass: "bg-surface-muted", source: "light-dark(neutral-100, neutral-850)" },
      { token: "--surface-elevated", twClass: "bg-surface-elevated", source: "light-dark(neutral-0, neutral-800)" },
    ],
  },
  {
    id: "glass-overlays",
    title: "RimGlass, Overlays & Shadows",
    description: "Optical tokens for RimGlass materials, modal scrims, focus rings, and ambient drop shadows.",
    tokens: [
      { token: "--surface-translucent", twClass: "bg-surface-translucent", source: "light-dark(0.80, 0.76)", translucent: true },
      { token: "--glass-hover", twClass: "bg-glass-hover", source: "light-dark(0.90, 0.82)", translucent: true },
      { token: "--glass-border", twClass: "border-glass-border", source: "light-dark(0.09, 0.09)", translucent: true },
      { token: "--glass-highlight", source: "light-dark(0.92, 0.22)", translucent: true },
      { token: "--glass-bottom-refract", source: "light-dark(0.34, 0.06)", translucent: true },
      { token: "--glass-contact", source: "light-dark(0.08, 0.34)", translucent: true },
      { token: "--glass-shadow", source: "light-dark(0.16, 0.52)", translucent: true },
      { token: "--scrim", twClass: "bg-scrim", source: "light-dark(0.22, 0.42)", translucent: true },
      { token: "--focus-ring", source: "color-mix(accent 55%)", translucent: true },
      { token: "--shadow-color-sm", source: "light-dark(0.08, 0.45)", translucent: true },
      { token: "--shadow-color-md", source: "light-dark(0.13, 0.72)", translucent: true },
    ],
  },
  {
    id: "typography-borders",
    title: "Typography & Borders",
    description: "Three-tier text hierarchy (primary, muted, subtle) plus standard and strong divider borders.",
    tokens: [
      { token: "--foreground", twClass: "text-foreground", source: "light-dark(neutral-925, neutral-90)" },
      { token: "--muted-foreground", twClass: "text-muted-foreground", source: "light-dark(neutral-600, neutral-450)" },
      { token: "--subtle-foreground", twClass: "text-subtle-foreground", source: "light-dark(neutral-550, neutral-400)" },
      { token: "--border", twClass: "border-border", source: "light-dark(0.08, 0.09)", translucent: true },
      { token: "--border-strong", twClass: "border-border-strong", source: "light-dark(0.16, 0.20)", translucent: true },
    ],
  },
  {
    id: "brand-accent",
    title: "Brand & Accent",
    description: "High-contrast inverted monochrome brand tokens and switchable sky-blue or mono accent palettes.",
    tokens: [
      { token: "--brand", twClass: "bg-brand", source: "light-dark(neutral-925, neutral-90)" },
      { token: "--brand-foreground", twClass: "text-brand-foreground", source: "light-dark(neutral-0, neutral-950)" },
      { token: "--accent", twClass: "bg-accent", source: "#1157CE / mono" },
      { token: "--accent-text", twClass: "text-accent-text", source: "light-dark(#1157CE, #A1C9FF)" },
      { token: "--on-accent", twClass: "text-on-accent", source: "#FFFFFF / mono" },
      { token: "--accent-container", twClass: "bg-accent-container", source: "light-dark(#D0E4FF, #04409F)" },
      { token: "--on-accent-container", twClass: "text-on-accent-container", source: "light-dark(#04409F, #D0E4FF)" },
    ],
  },
  {
    id: "semantic",
    title: "Semantic Status",
    description: "Five-role token sets across success, warning, danger, and info: solid fill, text, on-fill, container, and on-container.",
    tokens: [
      { token: "--success", twClass: "bg-success", source: "#006C35" },
      { token: "--success-text", twClass: "text-success-text", source: "light-dark(#006C35, #80DA88)" },
      { token: "--on-success", twClass: "text-on-success", source: "#FFFFFF" },
      { token: "--success-container", twClass: "bg-success-container", source: "light-dark(#BEEFBB, #00522C)" },
      { token: "--on-success-container", twClass: "text-on-success-container", source: "light-dark(#00522C, #BEEFBB)" },

      { token: "--warning", twClass: "bg-warning", source: "#9A4600" },
      { token: "--warning-text", twClass: "text-warning-text", source: "light-dark(#9A4600, #FFB683)" },
      { token: "--on-warning", twClass: "text-on-warning", source: "#FFFFFF" },
      { token: "--warning-container", twClass: "bg-warning-container", source: "light-dark(#FFDCC3, #753403)" },
      { token: "--on-warning-container", twClass: "text-on-warning-container", source: "light-dark(#753403, #FFDCC3)" },

      { token: "--danger", twClass: "bg-danger", source: "#B3251E" },
      { token: "--danger-text", twClass: "text-danger-text", source: "light-dark(#B3251E, #FFB3AE)" },
      { token: "--on-danger", twClass: "text-on-danger", source: "#FFFFFF" },
      { token: "--danger-container", twClass: "bg-danger-container", source: "light-dark(#FFDADC, #8A1A16)" },
      { token: "--on-danger-container", twClass: "text-on-danger-container", source: "light-dark(#8A1A16, #FFDADC)" },

      { token: "--info", twClass: "bg-info", source: "#1157CE" },
      { token: "--info-text", twClass: "text-info-text", source: "light-dark(#1157CE, #A1C9FF)" },
      { token: "--on-info", twClass: "text-on-info", source: "#FFFFFF" },
      { token: "--info-container", twClass: "bg-info-container", source: "light-dark(#D0E4FF, #04409F)" },
      { token: "--on-info-container", twClass: "text-on-info-container", source: "light-dark(#04409F, #D0E4FF)" },
    ],
  },
  {
    id: "neutrals",
    title: "Cool Neutral Scale",
    description: "14-step cool gray primitive palette referenced by semantic surface and text tokens.",
    tokens: [
      { token: "--ref-neutral-0", source: "oklch(1 0 0)" },
      { token: "--ref-neutral-50", source: "oklch(0.938 0.006 260)" },
      { token: "--ref-neutral-90", source: "oklch(0.945 0.003 260)" },
      { token: "--ref-neutral-100", source: "oklch(0.905 0.007 260)" },
      { token: "--ref-neutral-400", source: "oklch(0.695 0.008 260)" },
      { token: "--ref-neutral-450", source: "oklch(0.775 0.008 260)" },
      { token: "--ref-neutral-550", source: "oklch(0.525 0.008 260)" },
      { token: "--ref-neutral-600", source: "oklch(0.46 0.008 260)" },
      { token: "--ref-neutral-800", source: "oklch(0.28 0.008 260)" },
      { token: "--ref-neutral-850", source: "oklch(0.23 0.006 260)" },
      { token: "--ref-neutral-900", source: "oklch(0.18 0.004 260)" },
      { token: "--ref-neutral-925", source: "oklch(0.18 0.005 260)" },
      { token: "--ref-neutral-950", source: "oklch(0.145 0.004 260)" },
      { token: "--ref-neutral-1000", source: "oklch(0 0 0)" },
    ],
  },
];
