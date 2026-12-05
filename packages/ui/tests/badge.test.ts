import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Badge, badgeVariants, type BadgeVariant } from "../src/badge";

describe("badgeVariants", () => {
  const variants: BadgeVariant[] = [
    "default",
    "secondary",
    "outline",
    "ghost",
    "destructive",
    "success",
    "warning",
    "danger",
    "info",
    "glass",
  ];

  it("produces classes for every variant and restricts rimglass to glass", () => {
    for (const variant of variants) {
      const cls = badgeVariants({ variant });
      const tokens = cls.split(/\s+/);
      expect(tokens).toContain("badge-radius");
      expect(cls).toContain("has-data-[icon=inline-start]");
      expect(cls).toContain("has-data-[icon=inline-end]");
      if (variant === "glass") {
        expect(tokens).toContain("rimglass");
        expect(tokens).toContain("rimglass-rim");
      } else {
        expect(tokens).not.toContain("rimglass");
        expect(tokens).not.toContain("rimglass-rim");
      }
    }
  });

  it("maps semantic variants to container tokens and merges conflicting classes", () => {
    expect(badgeVariants()).toContain("bg-accent");
    expect(badgeVariants({ variant: "destructive" })).toContain("bg-danger");
    expect(badgeVariants({ variant: "success" })).toContain("bg-success-container");
    expect(badgeVariants({ variant: "warning" })).toContain("bg-warning-container");
    expect(badgeVariants({ variant: "danger" })).toContain("bg-danger-container");
    expect(badgeVariants({ variant: "info" })).toContain("bg-info-container");

    const merged = badgeVariants({ variant: "outline", className: "px-3 rounded-md" });
    const tokens = merged.split(/\s+/);
    expect(tokens).toContain("px-3");
    expect(tokens).toContain("rounded-md");
    expect(tokens).not.toContain("px-2");
  });
});

describe("Badge", () => {
  it("renders a span with data-slot=badge and forwards children", () => {
    const html = renderToStaticMarkup(createElement(Badge, { variant: "secondary" }, "Beta"));
    expect(html).toContain("<span");
    expect(html).toContain('data-slot="badge"');
    expect(html).toContain("bg-surface-muted");
    expect(html).toContain("Beta");
  });

  it("supports Base UI polymorphic render prop", () => {
    const html = renderToStaticMarkup(
      createElement(
        Badge,
        { variant: "outline", render: createElement("a", { href: "/colors" }) },
        "Palette tokens",
      ),
    );
    expect(html).toContain("<a ");
    expect(html).toContain('href="/colors"');
    expect(html).toContain('data-slot="badge"');
    expect(html).toContain("surface-raised");
    expect(html).toContain("Palette tokens");
  });
});
