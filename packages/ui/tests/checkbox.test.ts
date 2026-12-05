import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Checkbox, type CheckboxSize } from "../src/checkbox";

describe("Checkbox", () => {
  it("renders Base UI Checkbox.Root single root with peer, expanded hit area, hover accent border, and hidden input", () => {
    const sizes: CheckboxSize[] = ["sm", "default", "lg"];
    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(Checkbox, { size, className: "mt-0.5" }),
      );
      expect(html).toContain('role="checkbox"');
      expect(html).toContain('type="checkbox"');
      expect(html).toContain('data-slot="checkbox"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain("peer");
      expect(html).toContain("mt-0.5");
      expect(html).toContain("after:-inset-x-3");
      expect(html).toContain("surface-raised");
      expect(html).toContain("hover:border-outline-border-hover");
      expect(html).toContain('data-unchecked=""');
      expect(html).toContain('data-slot="checkbox-indicator"');
      expect(html).not.toContain("rimglass");
    }
  });

  it("exposes checked, indeterminate, invalid, and disabled Base UI state attributes", () => {
    const checkedHtml = renderToStaticMarkup(
      createElement(Checkbox, { defaultChecked: true }),
    );
    expect(checkedHtml).toContain('aria-checked="true"');
    expect(checkedHtml).toContain('data-checked=""');

    const mixedHtml = renderToStaticMarkup(
      createElement(Checkbox, {
        indeterminate: true,
        invalid: true,
        disabled: true,
      }),
    );
    expect(mixedHtml).toContain('aria-checked="mixed"');
    expect(mixedHtml).toContain('data-indeterminate=""');
    expect(mixedHtml).toContain('aria-invalid="true"');
    expect(mixedHtml).toContain('data-invalid=""');
    expect(mixedHtml).toContain("data-invalid:shadow-(--shadow-danger)");
    expect(mixedHtml).toContain('data-disabled=""');
    expect(mixedHtml).toContain('d="M4.2 8h7.6"');
  });
});
