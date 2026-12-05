import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { jsx } from "react/jsx-runtime";
import { describe, expect, it } from "vitest";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "../src/combobox";
import type { InputSize } from "../src/input";

const FRAMEWORKS = ["Next.js", "Nuxt", "Remix", "Astro"] as const;

describe("Combobox", () => {
  it("renders input group across sizes with raised surface, trigger, clear button, and defaultValue", () => {
    const sizes: InputSize[] = ["sm", "default", "lg"];
    const expectedHeights = { sm: "h-8", default: "h-9", lg: "h-11" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          Combobox<string>,
          { items: FRAMEWORKS, defaultValue: "Next.js", name: "framework" },
          createElement(ComboboxInput, {
            size,
            showClear: true,
            placeholder: "Select a framework...",
          }),
          createElement(
            ComboboxContent,
            null,
            createElement(ComboboxEmpty, null, "No matches found"),
            jsx(ComboboxList, {
              children: (item: string) =>
                createElement(ComboboxItem, { key: item, value: item }, item),
            }),
          ),
        ),
      );

      expect(html).toContain('data-slot="combobox-input-group"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedHeights[size]);
      expect(html).toContain("surface-raised");
      expect(html).toContain('data-slot="combobox-input"');
      expect(html).toContain('data-slot="combobox-trigger"');
      expect(html).toContain('data-slot="combobox-clear"');
      expect(html).toContain('value="Next.js"');
      expect(html).not.toContain("rimglass");
    }
  });

  it("exposes invalid, disabled, and floating variant attributes on ComboboxInput", () => {
    const invalidHtml = renderToStaticMarkup(
      createElement(
        Combobox<string>,
        { items: FRAMEWORKS, disabled: true },
        createElement(ComboboxInput, { invalid: true, placeholder: "Search..." }),
      ),
    );

    expect(invalidHtml).toContain('aria-invalid="true"');
    expect(invalidHtml).toContain('data-invalid=""');
    expect(invalidHtml).toContain("has-data-invalid:shadow-(--shadow-danger)");
    expect(invalidHtml).toContain('data-disabled=""');

    const floatingHtml = renderToStaticMarkup(
      createElement(
        Combobox<string>,
        { items: FRAMEWORKS },
        createElement(ComboboxInput, {
          variant: "floating",
          showTrigger: false,
          placeholder: "Filter...",
        }),
      ),
    );
    expect(floatingHtml).toContain('data-variant="floating"');
    expect(floatingHtml).toContain("rounded-[calc(var(--radius-card)-6px)]");
    expect(floatingHtml).toContain("surface-raised");
    expect(floatingHtml).not.toContain("rimglass");
    expect(floatingHtml).not.toContain('data-slot="combobox-trigger"');
  });

  it("renders multi-select ComboboxChips with selected chips and remove buttons", () => {
    const html = renderToStaticMarkup(
      createElement(
        Combobox<string, true>,
        {
          items: FRAMEWORKS,
          multiple: true,
          defaultValue: ["Next.js", "Astro"],
        },
        createElement(
          ComboboxChips,
          null,
          jsx(ComboboxValue, {
            children: (values: string[]) =>
              values.map((val) =>
                createElement(ComboboxChip, { key: val }, val),
              ),
          }),
          createElement(ComboboxChipsInput, { placeholder: "Add framework..." }),
        ),
      ),
    );

    expect(html).toContain('data-slot="combobox-chips"');
    expect(html).toContain("surface-raised");
    expect(html).toContain('data-slot="combobox-chip"');
    expect(html).toContain('data-slot="combobox-chip-remove"');
    expect(html).toContain('data-slot="combobox-chip-input"');
    expect(html).toContain("Next.js");
    expect(html).toContain("Astro");
  });
});
