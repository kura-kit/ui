import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  itemMediaVariants,
  itemVariants,
  type ItemMediaVariant,
  type ItemSize,
  type ItemVariant,
} from "../src/item";

describe("itemVariants", () => {
  const variants: ItemVariant[] = ["default", "outline", "muted"];
  const sizes: ItemSize[] = ["default", "sm", "xs"];

  it("produces classes for every variant and size without rimglass", () => {
    for (const variant of variants) {
      for (const size of sizes) {
        const cls = itemVariants({ variant, size });
        expect(cls).toContain("group/item");
        expect(cls).toContain("rounded-[var(--radius-card)]");
        expect(cls).not.toContain("rimglass");
        if (variant === "outline") {
          expect(cls).toContain("surface-raised");
        } else {
          expect(cls).not.toContain("surface-raised");
        }
      }
    }
  });

  it("merges overriding utility classes cleanly", () => {
    const merged = itemVariants({ variant: "outline", size: "sm", className: "px-5 rounded-xl" });
    const tokens = merged.split(/\s+/);
    expect(tokens).toContain("px-5");
    expect(tokens).toContain("rounded-xl");
    expect(tokens).not.toContain("px-3");
  });
});

describe("itemMediaVariants", () => {
  const variants: ItemMediaVariant[] = ["default", "icon", "image"];

  it("applies 20px title-aligned icon box to icon variant and clipping to image variant", () => {
    for (const variant of variants) {
      const cls = itemMediaVariants({ variant });
      expect(cls).not.toContain("surface-raised");
      if (variant === "icon") {
        expect(cls).toContain("h-5");
        expect(cls).toContain("w-[18px]");
      }
      if (variant === "image") {
        expect(cls).toContain("overflow-hidden");
      }
    }
  });
});

describe("Item", () => {
  it("renders compound group, separator, header, media, content, actions, and footer slots", () => {
    const html = renderToStaticMarkup(
      createElement(
        ItemGroup,
        null,
        createElement(
          Item,
          { variant: "outline", size: "sm" },
          createElement(ItemHeader, null, "Header metadata"),
          createElement(ItemMedia, { variant: "icon" }, "icon"),
          createElement(
            ItemContent,
            null,
            createElement(ItemTitle, null, "Data sync"),
            createElement(ItemDescription, null, "Automatically sync the latest workspace changes."),
          ),
          createElement(ItemActions, null, "Manage"),
          createElement(ItemFooter, null, "Last updated 2 minutes ago"),
        ),
        createElement(ItemSeparator, null),
        createElement(
          Item,
          { variant: "muted", size: "xs" },
          createElement(ItemMedia, { variant: "image" }, createElement("img", { src: "/poster.png", alt: "Cover" })),
          createElement(ItemContent, null, createElement(ItemTitle, null, "Second item")),
        ),
      ),
    );

    expect(html).toContain('role="list"');
    expect(html).toContain('data-slot="item-group"');
    expect(html).toContain('data-slot="item"');
    expect(html).toContain('data-variant="outline"');
    expect(html).toContain('data-size="sm"');
    expect(html).toContain('data-slot="item-header"');
    expect(html).toContain('data-slot="item-media"');
    expect(html).toContain('data-variant="icon"');
    expect(html).toContain('data-slot="item-content"');
    expect(html).toContain('data-slot="item-title"');
    expect(html).toContain('data-slot="item-description"');
    expect(html).toContain('data-slot="item-actions"');
    expect(html).toContain('data-slot="item-footer"');
    expect(html).toContain('data-slot="item-separator"');
    expect(html).toContain('role="separator"');
    expect(html).toContain('aria-orientation="horizontal"');
    expect(html).toContain('data-variant="muted"');
    expect(html).toContain('data-size="xs"');
    expect(html).toContain('data-variant="image"');
  });

  it("supports Base UI polymorphic render prop for links and buttons", () => {
    const linkHtml = renderToStaticMarkup(
      createElement(
        Item,
        { variant: "outline", render: createElement("a", { href: "/settings" }) },
        createElement(ItemContent, null, createElement(ItemTitle, null, "Go to settings")),
      ),
    );

    expect(linkHtml).toContain("<a ");
    expect(linkHtml).toContain('href="/settings"');
    expect(linkHtml).toContain('data-slot="item"');
    expect(linkHtml).toContain('data-variant="outline"');
    expect(linkHtml).toContain("surface-raised");

    const buttonHtml = renderToStaticMarkup(
      createElement(
        Item,
        { render: createElement("button", { type: "button" }) },
        createElement(ItemContent, null, createElement(ItemTitle, null, "Trigger action")),
      ),
    );

    expect(buttonHtml).toContain("<button ");
    expect(buttonHtml).toContain('type="button"');
    expect(buttonHtml).toContain('data-slot="item"');
  });
});
