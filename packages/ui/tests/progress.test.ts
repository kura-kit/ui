import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
  type ProgressSize,
} from "../src/progress";

describe("Progress", () => {
  it("renders determinate progress with label, formatted value, and size tokens", () => {
    const sizes: ProgressSize[] = ["xs", "sm", "default", "lg"];
    const expectedHeights = { xs: "h-0.5", sm: "h-1", default: "h-1.5", lg: "h-2.5" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          Progress,
          { value: 64, size },
          createElement(ProgressLabel, null, "Sync progress"),
          createElement(ProgressValue),
        ),
      );
      expect(html).toContain('role="progressbar"');
      expect(html).toContain('aria-valuenow="64"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedHeights[size]);
      expect(html).toContain('data-slot="progress-label"');
      expect(html).toContain('data-slot="progress-value"');
      expect(html).toContain("width:64%");
      expect(html).not.toContain("progress-indicator-secondary");
    }
  });

  it("supports both linear and trickle indeterminate variants", () => {
    const linearHtml = renderToStaticMarkup(
      createElement(Progress, { value: null, indeterminateVariant: "linear" }),
    );
    expect(linearHtml).toContain('data-indeterminate=""');
    expect(linearHtml).toContain('data-indeterminate-variant="linear"');
    expect(linearHtml).toContain('data-slot="progress-indicator-secondary"');

    const trickleHtml = renderToStaticMarkup(
      createElement(Progress, { value: null, indeterminateVariant: "trickle" }),
    );
    expect(trickleHtml).toContain('data-indeterminate=""');
    expect(trickleHtml).toContain('data-indeterminate-variant="trickle"');
    expect(trickleHtml).not.toContain('data-slot="progress-indicator-secondary"');
  });
});
