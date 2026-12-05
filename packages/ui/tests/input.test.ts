import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Input, type InputSize } from "../src/input";
import {
  getDefaultStripPrefixes,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  stripInputPrefix,
} from "../src/input-group";

describe("Input", () => {
  it("renders Base UI raised surface input across sizes without rimglass", () => {
    const sizes: InputSize[] = ["sm", "default", "lg"];
    const expectedHeights = { sm: "h-8", default: "h-9", lg: "h-11" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(Input, { size, placeholder: "Enter text" }),
      );
      expect(html).toContain('data-slot="input"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain("surface-raised");
      expect(html).toContain("hover:border-outline-border-hover");
      expect(html).toContain("input-radius");
      expect(html).toContain(expectedHeights[size]);
      expect(html).not.toContain("rimglass");
    }
  });

  it("exposes invalid, disabled, and readonly state attributes", () => {
    const html = renderToStaticMarkup(
      createElement(Input, { invalid: true, disabled: true, readOnly: true }),
    );
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-invalid=""');
    expect(html).toContain("data-invalid:shadow-(--shadow-danger)");
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('data-readonly=""');
  });
});

describe("InputGroup", () => {
  it("composes InputGroup, InputGroupAddon, InputGroupText, and InputGroupInput", () => {
    const html = renderToStaticMarkup(
      createElement(
        InputGroup,
        null,
        createElement(
          InputGroupAddon,
          null,
          createElement(InputGroupText, null, "https://"),
        ),
        createElement(InputGroupInput, {
          stripPrefixes: "https://",
          placeholder: "example.com",
        }),
      ),
    );
    expect(html).toContain('data-slot="input-group"');
    expect(html).toContain('data-slot="input-group-addon"');
    expect(html).toContain('data-slot="input-group-text"');
    expect(html).toContain('data-slot="input-group-control"');
    expect(html).toContain("https://");
    expect(html).not.toContain("rimglass");
  });
});

describe("stripInputPrefix", () => {
  it("treats https:// and http:// as equivalent schemes", () => {
    const httpsPrefixes = getDefaultStripPrefixes("https://");
    const httpPrefixes = getDefaultStripPrefixes("http://");
    expect(httpsPrefixes).toEqual(["https://", "http://"]);
    expect(httpPrefixes).toEqual(["https://", "http://"]);

    expect(stripInputPrefix("https://example.com", httpsPrefixes)).toBe("example.com");
    expect(stripInputPrefix("http://example.com/feed", httpsPrefixes)).toBe(
      "example.com/feed",
    );
    expect(stripInputPrefix("HTTPS://Example.COM/Path", httpsPrefixes)).toBe(
      "Example.COM/Path",
    );
    expect(stripInputPrefix("  http://https://example.com", httpsPrefixes)).toBe(
      "example.com",
    );
    expect(stripInputPrefix("https://", httpsPrefixes)).toBe("");
  });

  it("strips custom schemes such as file:// while leaving unmatched text intact", () => {
    const filePrefixes = getDefaultStripPrefixes("file://");
    expect(stripInputPrefix("file:///Users/demo/media.mp4", filePrefixes)).toBe(
      "/Users/demo/media.mp4",
    );
    expect(stripInputPrefix("FILE://localhost/data.db", filePrefixes)).toBe(
      "localhost/data.db",
    );
    expect(stripInputPrefix("  plain-host.local", filePrefixes)).toBe(
      "  plain-host.local",
    );
  });
});
