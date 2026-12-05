import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Switch, type SwitchSize } from "../src/switch";

describe("Switch", () => {
  it("renders Base UI switch across sizes with raised surface, hover accent border, thumb, and hidden input", () => {
    const sizes: SwitchSize[] = ["sm", "default", "lg"];
    const expectedTracks = { sm: "w-9", default: "w-11", lg: "w-[52px]" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(createElement(Switch, { size }));
      expect(html).toContain('role="switch"');
      expect(html).toContain('type="checkbox"');
      expect(html).toContain('data-slot="switch"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain('data-slot="switch-thumb"');
      expect(html).toContain("translate-x-0");
      expect(html).toContain("transition-[translate,width,background-color,box-shadow]");
      expect(html).toContain(expectedTracks[size]);
      expect(html).toContain("surface-raised");
      expect(html).toContain("hover:border-outline-border-hover");
      expect(html).toContain('data-unchecked=""');
      expect(html).not.toContain("rimglass");
    }
  });

  it("exposes checked, invalid, disabled, and readonly state attributes", () => {
    const checkedHtml = renderToStaticMarkup(
      createElement(Switch, { defaultChecked: true }),
    );
    expect(checkedHtml).toContain('aria-checked="true"');
    expect(checkedHtml).toContain('data-checked=""');

    const stateHtml = renderToStaticMarkup(
      createElement(Switch, { invalid: true, disabled: true, readOnly: true }),
    );
    expect(stateHtml).toContain('aria-invalid="true"');
    expect(stateHtml).toContain('data-invalid=""');
    expect(stateHtml).toContain("data-invalid:shadow-(--shadow-danger)");
    expect(stateHtml).toContain('data-disabled=""');
    expect(stateHtml).toContain('data-readonly=""');
  });
});
