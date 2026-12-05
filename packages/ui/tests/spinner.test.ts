import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Spinner, type SpinnerSize } from "../src/spinner";

describe("Spinner", () => {
  it("renders standalone status semantics, elastic arc geometry, and all size tokens", () => {
    const sizes: SpinnerSize[] = ["xs", "sm", "default", "lg"];
    for (const size of sizes) {
      const html = renderToStaticMarkup(createElement(Spinner, { size }));
      expect(html).toContain('data-slot="spinner"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain('role="status"');
      expect(html).toContain('aria-label="Loading"');
      expect(html).toContain('data-spinner-arc=""');
      expect(html).toContain('pathLength="100"');
    }
  });

  it("omits role and aria-label when marked decorative via aria-hidden", () => {
    const html = renderToStaticMarkup(
      createElement(Spinner, { "aria-hidden": true, label: "Loading" }),
    );
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain('role="status"');
    expect(html).not.toContain("aria-label=");
  });
});
