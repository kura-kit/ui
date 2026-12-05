import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Button,
  buttonVariants,
  type ButtonSize,
  type ButtonVariant,
} from "../src/button";

describe("buttonVariants", () => {
  const variants: ButtonVariant[] = [
    "default",
    "secondary",
    "outline",
    "ghost",
    "destructive",
    "link",
    "glass",
  ];
  const sizes: ButtonSize[] = [
    "xs",
    "sm",
    "default",
    "lg",
    "icon-xs",
    "icon-sm",
    "icon",
    "icon-lg",
  ];

  it("produces non-empty classes for every variant and restricts rimglass to glass", () => {
    for (const variant of variants) {
      const cls = buttonVariants({ variant });
      expect(cls.length).toBeGreaterThan(0);
      const tokens = cls.split(/\s+/);
      expect(tokens).toContain("btn-radius");
      if (variant === "glass") {
        expect(tokens).toContain("rimglass");
        expect(tokens).toContain("rimglass-rim");
      } else {
        expect(tokens).not.toContain("rimglass");
        expect(tokens).not.toContain("rimglass-rim");
      }
    }
  });

  it("uses Accent for default primary button, Danger for destructive, and resolves conflicts via tailwind-merge", () => {
    const primary = buttonVariants();
    expect(primary).toContain("bg-accent");
    expect(primary).toContain("text-on-accent");

    const danger = buttonVariants({ variant: "destructive" });
    expect(danger).toContain("bg-danger");
    expect(danger).toContain("text-on-danger");

    const outline = buttonVariants({ variant: "outline" });
    expect(outline).toContain("hover:border-outline-border-hover");

    const overridden = buttonVariants({ size: "default", className: "h-12 px-6" });
    const tokens = overridden.split(/\s+/);
    expect(tokens).toContain("h-12");
    expect(tokens).toContain("px-6");
    expect(tokens).not.toContain("h-9");
    expect(tokens).not.toContain("px-3.5");
  });

  it("supports all 8 sizes, bidirectional data-icon spacing, icon glass ink tone, and rounded-full composition", () => {
    for (const size of sizes) {
      const cls = buttonVariants({ size });
      expect(cls.length).toBeGreaterThan(0);
      if (size.startsWith("icon")) {
        expect(cls).not.toContain("has-data-[icon=inline-start]");
        expect(cls).not.toContain("has-data-[icon=inline-end]");
      } else {
        expect(cls).toContain("has-data-[icon=inline-start]");
        expect(cls).toContain("has-data-[icon=inline-end]");
      }
    }

    const iconCls = buttonVariants({
      variant: "glass",
      size: "icon-lg",
      className: "rounded-full",
    });
    expect(iconCls).toContain("size-11");
    expect(iconCls).toContain("rounded-full");
    expect(iconCls).toContain("text-muted-foreground");

    const textCls = buttonVariants({
      variant: "glass",
      size: "lg",
      className: "rounded-full",
    });
    expect(textCls).toContain("text-foreground");
    expect(textCls).not.toContain("text-muted-foreground");
  });
});

describe("Button", () => {
  it("defaults to type=button with data-slot, data-focusable, and no disabled attributes", () => {
    const html = renderToStaticMarkup(createElement(Button, null, "Save"));
    expect(html).toContain('type="button"');
    expect(html).toContain('data-slot="button"');
    expect(html).toContain('data-focusable=""');
    expect(html).not.toMatch(/\sdisabled(?:=|\s|>)/);
    expect(html).not.toContain("data-disabled=");
    expect(html).not.toContain("aria-disabled=");
  });

  it("sets native disabled when focusableWhenDisabled is false", () => {
    const html = renderToStaticMarkup(createElement(Button, { disabled: true }, "Save"));
    expect(html).toMatch(/\sdisabled(?:=|\s|>)/);
    expect(html).toContain('data-disabled=""');
    expect(html).not.toContain("aria-disabled=");
  });

  it("keeps button focusable via Base UI focusableWhenDisabled", () => {
    const html = renderToStaticMarkup(
      createElement(Button, { disabled: true, focusableWhenDisabled: true }, "Save"),
    );
    expect(html).toContain('aria-disabled="true"');
    expect(html).toContain('data-disabled=""');
    expect(html).not.toMatch(/\sdisabled(?:=|\s|>)/);
  });

  it("sets loading semantics and replaces children only for icon sizes", () => {
    const textHtml = renderToStaticMarkup(
      createElement(Button, { loading: true }, "Submit"),
    );
    expect(textHtml).toContain('aria-busy="true"');
    expect(textHtml).toContain('aria-disabled="true"');
    expect(textHtml).toContain('data-loading=""');
    expect(textHtml).toContain('data-slot="spinner"');
    expect(textHtml).toContain("Submit");

    const iconHtml = renderToStaticMarkup(
      createElement(Button, { loading: true, size: "icon", "aria-label": "Save" }, "ICON"),
    );
    expect(iconHtml).toContain('data-slot="spinner"');
    expect(iconHtml).not.toContain("ICON");
  });

  it("supports Base UI polymorphic render prop for links", () => {
    const html = renderToStaticMarkup(
      createElement(
        Button,
        {
          variant: "outline",
          nativeButton: false,
          render: createElement("a", { href: "/colors" }),
        },
        "View palette",
      ),
    );
    expect(html).toContain("<a ");
    expect(html).toContain('href="/colors"');
    expect(html).toContain('data-slot="button"');
    expect(html).toContain("surface-raised");
    expect(html).toContain("View palette");
    expect(html).not.toContain('type="button"');
  });
});
