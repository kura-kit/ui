import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Label } from "../src/label";

describe("Label", () => {
  it("renders native label semantics with htmlFor, data-slot, and Base UI data-disabled peer/has hooks", () => {
    const html = renderToStaticMarkup(
      createElement(Label, { htmlFor: "field-name" }, "Name"),
    );
    expect(html).toContain("<label");
    expect(html).toContain('for="field-name"');
    expect(html).toContain('data-slot="label"');
    expect(html).toContain("peer-data-disabled:opacity-50");
    expect(html).toContain("has-data-disabled:opacity-50");
    expect(html).toContain("Name");
    expect(html).not.toContain("data-required=");
    expect(html).not.toContain("data-disabled=");
  });

  it("renders decorative required indicator and disabled state attributes", () => {
    const html = renderToStaticMarkup(
      createElement(Label, { required: true, disabled: true }, "Server URL"),
    );
    expect(html).toContain('data-required=""');
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("*");
  });
});
