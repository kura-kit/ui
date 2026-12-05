import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupItemSize,
} from "../src/radio-group";

describe("RadioGroup", () => {
  it("renders radiogroup and items across sizes with checked state, indicator, and hidden input", () => {
    const sizes: RadioGroupItemSize[] = ["sm", "default", "lg"];
    const expectedClasses = {
      sm: "size-4",
      default: "size-[18px]",
      lg: "size-5",
    };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          RadioGroup,
          { defaultValue: "comfortable", name: "density" },
          createElement(RadioGroupItem, { value: "default", size }),
          createElement(RadioGroupItem, { value: "comfortable", size }),
        ),
      );

      expect(html).toContain('role="radiogroup"');
      expect(html).toContain('data-slot="radio-group"');
      expect(html).toContain('role="radio"');
      expect(html).toContain('data-slot="radio-group-item"');
      expect(html).toContain('data-slot="radio-group-indicator"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedClasses[size]);
      expect(html).toContain("surface-raised");
      expect(html).toContain('data-checked=""');
      expect(html).toContain('data-unchecked=""');
      expect(html).toContain('name="density"');
      expect(html).not.toContain("rimglass");
    }
  });

  it("exposes disabled, readonly, and invalid state attributes", () => {
    const html = renderToStaticMarkup(
      createElement(
        RadioGroup,
        { defaultValue: "email", disabled: true, readOnly: true, invalid: true },
        createElement(RadioGroupItem, { value: "email", invalid: true }),
      ),
    );

    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-invalid=""');
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('data-readonly=""');
  });
});
