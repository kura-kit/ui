import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  type AlertVariant,
} from "../src/alert";

describe("Alert", () => {
  it("renders non-glass raised surface across all semantic variants", () => {
    const variants: AlertVariant[] = [
      "default",
      "info",
      "success",
      "warning",
      "destructive",
    ];

    for (const variant of variants) {
      const html = renderToStaticMarkup(
        createElement(
          Alert,
          { variant },
          createElement(AlertTitle, null, "Alert Title"),
          createElement(AlertDescription, null, "Alert description"),
        ),
      );

      expect(html).toContain('role="alert"');
      expect(html).toContain('data-slot="alert"');
      expect(html).toContain(`data-variant="${variant}"`);
      expect(html).toContain("surface-raised");
      expect(html).not.toContain("rimglass");
      expect(html).toContain('data-slot="alert-title"');
      expect(html).toContain('data-slot="alert-description"');
    }
  });

  it("supports AlertAction slot alongside icon and copy", () => {
    const html = renderToStaticMarkup(
      createElement(
        Alert,
        { variant: "destructive" },
        createElement("span", { "data-icon": "", "aria-hidden": "true" }),
        createElement(AlertTitle, null, "Sync failed"),
        createElement(AlertDescription, null, "Connection timed out. Please try again later."),
        createElement(AlertAction, null, "Retry"),
      ),
    );

    expect(html).toContain('data-slot="alert-action"');
    expect(html).toContain("border-danger/25");
    expect(html).toContain("bg-danger-container/35");
  });
});
