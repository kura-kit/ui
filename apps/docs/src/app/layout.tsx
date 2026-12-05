import "@fontsource-variable/inter/opsz.css";
import { Toaster } from "@kura-kit/ui/toast";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DesignDocsShell } from "@/features/design-docs/components/design-docs-shell";
import { TopProgressBar } from "@/features/design-docs/components/top-progress-bar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "KuraKit",
    template: "%s · KuraKit",
  },
  description: "KuraKit — A lightweight React 19 component library built on Base UI and Tailwind CSS v4.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8ebef" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const BOOT_THEME_SCRIPT = `(function () {
  var r = document.documentElement;
  try {
    var theme = localStorage.getItem("kurakit-docs-theme");
    if (theme === "light" || theme === "dark") r.dataset.theme = theme;
    if (localStorage.getItem("kurakit-docs-accent") === "mono") r.dataset.accent = "mono";
  } catch (e) {}
})();`;

export default function UiDocsRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_THEME_SCRIPT }} />
      </head>
      <body className="min-h-full font-sans">
        <TopProgressBar />
        <DesignDocsShell>{children}</DesignDocsShell>
        <Toaster />
      </body>
    </html>
  );
}
