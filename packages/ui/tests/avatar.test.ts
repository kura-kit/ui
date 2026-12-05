import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarSize,
} from "../src/avatar";

describe("Avatar", () => {
  it("renders root across sizes with fallback, keepMounted image, and badge", () => {
    const sizes: AvatarSize[] = ["sm", "default", "lg"];
    const expectedClasses = { sm: "size-6", default: "size-8", lg: "size-10" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          Avatar,
          { size },
          createElement(AvatarImage, {
            src: "/avatar.png",
            alt: "Alice",
            keepMounted: true,
          }),
          createElement(AvatarFallback, null, "A"),
          createElement(AvatarBadge, { className: "bg-success" }),
        ),
      );

      expect(html).toContain('data-slot="avatar"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedClasses[size]);
      expect(html).toContain('data-slot="avatar-image"');
      expect(html).toContain('data-slot="avatar-fallback"');
      expect(html).toContain('data-slot="avatar-badge"');
      expect(html).toContain("bg-success");
      expect(html).toContain("var(--surface-raised-highlight)");
      expect(html).toContain("A");
      expect(html).not.toContain("rimglass");
    }
  });

  it("truncates string fallback to a single character for both CJK and Latin text", () => {
    const zhHtml = renderToStaticMarkup(
      createElement(Avatar, null, createElement(AvatarFallback, null, "李四")),
    );
    expect(zhHtml).toContain(">李<");
    expect(zhHtml).not.toContain("李四");

    const enHtml = renderToStaticMarkup(
      createElement(Avatar, null, createElement(AvatarFallback, null, "zhangsan")),
    );
    expect(enHtml).toContain(">Z<");
    expect(enHtml).not.toContain("zhangsan");
  });

  it("renders overlapping AvatarGroup with AvatarGroupCount", () => {
    const html = renderToStaticMarkup(
      createElement(
        AvatarGroup,
        null,
        createElement(Avatar, null, createElement(AvatarFallback, null, "A")),
        createElement(Avatar, null, createElement(AvatarFallback, null, "B")),
        createElement(AvatarGroupCount, null, "+3"),
      ),
    );

    expect(html).toContain('data-slot="avatar-group"');
    expect(html).toContain("-space-x-2");
    expect(html).toContain('data-slot="avatar-group-count"');
    expect(html).toContain("tabular-nums");
    expect(html).toContain("+3");
  });
});
