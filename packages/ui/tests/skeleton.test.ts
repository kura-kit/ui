import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Skeleton } from "../src/skeleton";

describe("Skeleton", () => {
  it("renders a shimmer div hidden from assistive technology by default", () => {
    const html = renderToStaticMarkup(createElement(Skeleton, { className: "h-4 w-32" }));
    expect(html).toContain('data-slot="skeleton"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("skeleton-shimmer");
    expect(html).toContain("h-4 w-32");
  });

  it("allows overriding attributes like aria-hidden and role", () => {
    const html = renderToStaticMarkup(
      createElement(Skeleton, { "aria-hidden": false, role: "status", "aria-label": "Loading" }),
    );
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-label="Loading"');
  });
});
