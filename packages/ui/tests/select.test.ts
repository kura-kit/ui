import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type SelectTriggerSize,
} from "../src/select";

const ITEMS = {
  utc8: "UTC+08:00 Beijing",
  utc9: "UTC+09:00 Tokyo",
};

describe("Select", () => {
  it("renders trigger across sizes with raised surface, placeholder, items label mapping, and hidden input", () => {
    const sizes: SelectTriggerSize[] = ["sm", "default", "lg"];
    const expectedHeights = { sm: "h-8", default: "h-9", lg: "h-11" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          Select,
          { items: ITEMS, name: "timezone" },
          createElement(
            SelectTrigger,
            { size },
            createElement(SelectValue, { placeholder: "Select timezone" }),
          ),
          createElement(
            SelectContent,
            null,
            createElement(SelectItem, { value: "utc8" }, "UTC+08:00 Beijing"),
          ),
        ),
      );

      expect(html).toContain('data-slot="select-trigger"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedHeights[size]);
      expect(html).toContain("surface-raised");
      expect(html).toContain("hover:border-outline-border-hover");
      expect(html).toContain("Select timezone");
      expect(html).toContain("data-placeholder");
      expect(html).toContain('name="timezone"');
      expect(html).not.toContain("rimglass");
    }

    const selectedHtml = renderToStaticMarkup(
      createElement(
        Select,
        { items: ITEMS, defaultValue: "utc8" },
        createElement(
          SelectTrigger,
          null,
          createElement(SelectValue, { placeholder: "Select timezone" }),
        ),
      ),
    );
    expect(selectedHtml).toContain("UTC+08:00 Beijing");
  });

  it("exposes invalid, disabled, and readonly state attributes on trigger", () => {
    const html = renderToStaticMarkup(
      createElement(
        Select,
        { disabled: true, readOnly: true },
        createElement(
          SelectTrigger,
          { invalid: true },
          createElement(SelectValue, { placeholder: "Please select" }),
        ),
      ),
    );

    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-invalid=""');
    expect(html).toContain("data-invalid:shadow-(--shadow-danger)");
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('data-readonly=""');
  });

  it("keeps trigger geometry stable across sizes without press scaling", () => {
    const cases: Array<{
      size: SelectTriggerSize;
      height: string;
      pl: string;
      text: string;
    }> = [
      { size: "sm", height: "h-8", pl: "pl-2.5", text: "text-xs" },
      { size: "default", height: "h-9", pl: "pl-3", text: "text-sm" },
      { size: "lg", height: "h-11", pl: "pl-3.5", text: "text-sm" },
    ];

    for (const { size, height, pl, text } of cases) {
      const html = renderToStaticMarkup(
        createElement(
          Select,
          { items: ITEMS, defaultValue: "utc8" },
          createElement(
            SelectTrigger,
            { size },
            createElement(SelectValue, null),
          ),
        ),
      );

      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(height);
      expect(html).toContain(pl);
      expect(html).toContain(text);
      expect(html).not.toContain("active:scale");
    }
  });
});
