"use client";

import { Badge } from "@kurakit/ui/badge";
import { cn } from "@kurakit/ui/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import { KuraKitLogo } from "@/features/design-docs/components/kurakit-logo";
import { DESIGN_NAV_GROUPS } from "@/features/design-docs/data/nav";

type ThemeMode = "light" | "dark" | "system";
type AccentTone = "blue" | "mono";

const THEME_STORAGE_KEY = "kurakit-docs-theme";
const ACCENT_STORAGE_KEY = "kurakit-docs-accent";
const listeners = new Set<() => void>();

function subscribePrefs(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyPrefs() {
  for (const listener of listeners) listener();
}

function getClientTheme(): ThemeMode {
  const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
  return raw === "light" || raw === "dark" ? raw : "system";
}

function getClientAccent(): AccentTone {
  return window.localStorage.getItem(ACCENT_STORAGE_KEY) === "mono" ? "mono" : "blue";
}

function applyTheme(next: ThemeMode) {
  const root = document.documentElement;
  if (next === "system") {
    root.removeAttribute("data-theme");
    window.localStorage.removeItem(THEME_STORAGE_KEY);
  } else {
    root.setAttribute("data-theme", next);
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  }
  notifyPrefs();
}

function applyAccent(next: AccentTone) {
  const root = document.documentElement;
  if (next === "mono") {
    root.setAttribute("data-accent", "mono");
    window.localStorage.setItem(ACCENT_STORAGE_KEY, "mono");
  } else {
    root.removeAttribute("data-accent");
    window.localStorage.removeItem(ACCENT_STORAGE_KEY);
  }
  notifyPrefs();
}

const THEME_ITEMS: ReadonlyArray<{
  value: ThemeMode;
  label: string;
  icon: string;
}> = [
  { value: "light", label: "Light", icon: "icon-[material-symbols--light-mode-outline-rounded]" },
  { value: "dark", label: "Dark", icon: "icon-[material-symbols--dark-mode-outline-rounded]" },
  { value: "system", label: "System", icon: "icon-[material-symbols--desktop-windows-outline-rounded]" },
];

const ACCENT_ITEMS: ReadonlyArray<{
  value: AccentTone;
  label: string;
}> = [
  { value: "blue", label: "Sky Blue" },
  { value: "mono", label: "Mono" },
];

function ThemeControls() {
  const theme = useSyncExternalStore(subscribePrefs, getClientTheme, () => "system");
  const accent = useSyncExternalStore(subscribePrefs, getClientAccent, () => "blue");

  return (
    <div className="flex flex-col gap-2.5 border-y border-border/80 py-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-subtle-foreground">Theme</span>
        <div
          className="inline-flex rounded-[var(--radius-control)] bg-foreground/[0.05] p-0.5"
          role="group"
          aria-label="Theme mode"
        >
          {THEME_ITEMS.map((item) => {
            const active = theme === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-label={item.label}
                aria-pressed={active}
                title={item.label}
                onClick={() => applyTheme(item.value)}
                className={cn(
                  "rimglass-interactive inline-flex h-6 w-7 items-center justify-center rounded-[calc(var(--radius-control)-2px)] text-xs",
                  active
                    ? "bg-surface text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className={cn(item.icon, "size-3.5")} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-subtle-foreground">Accent</span>
        <div
          className="inline-flex rounded-[var(--radius-control)] bg-foreground/[0.05] p-0.5"
          role="group"
          aria-label="Accent color"
        >
          {ACCENT_ITEMS.map((item) => {
            const active = accent === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => applyAccent(item.value)}
                className={cn(
                  "rimglass-interactive inline-flex h-6 items-center justify-center rounded-[calc(var(--radius-control)-2px)] px-2 text-xs font-medium",
                  active
                    ? "bg-surface text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DesignDocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <div className="min-h-screen bg-background text-foreground">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl items-start">
        <aside className="rimglass rimglass-rim sticky top-5 my-5 ml-4 hidden h-[calc(100vh-2.5rem)] w-58 shrink-0 flex-col gap-5 rounded-[var(--radius-panel)] px-3.5 py-5 md:flex lg:ml-6">
          <div className="flex items-center justify-between gap-2 px-1">
            <a
              href="https://github.com/kura-kit/ui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md focus-visible:outline-2"
            >
              <KuraKitLogo />
            </a>
            <div className="inline-flex items-center gap-1">
              <Badge variant="info" className="rounded-md px-1.5! py-0.5 text-[11px]">
                Beta
              </Badge>
              <Badge variant="ghost" className="rounded-md bg-foreground/[0.06]! px-1.5! py-0.5 text-[11px]">
                MIT
              </Badge>
            </div>
          </div>

          <ThemeControls />

          <nav aria-label="Component documentation navigation" className="flex flex-1 flex-col gap-6 overflow-y-auto pr-1">
            {DESIGN_NAV_GROUPS.map((group) => (
              <div key={group.label} className="flex flex-col gap-1">
                <p className="px-2.5 pb-1 text-xs font-medium text-subtle-foreground">
                  {group.label}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-[var(--radius-control)] px-2.5 py-1.5 text-sm transition-colors",
                            active
                              ? "bg-foreground/[0.08] font-medium text-foreground"
                              : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground",
                          )}
                        >
                          <span>{item.title}</span>
                          {item.badge ? (
                            <Badge variant="ghost" className="rounded bg-foreground/[0.06]! px-1.5! py-0.5 text-[10px] text-subtle-foreground!">
                              {item.badge}
                            </Badge>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
