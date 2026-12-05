import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "../src/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerDirection,
} from "../src/drawer";

describe("Drawer", () => {
  it("renders trigger and supports Base UI render composition across directions", () => {
    const directions: DrawerDirection[] = ["bottom", "top", "left", "right"];

    for (const direction of directions) {
      const html = renderToStaticMarkup(
        createElement(
          Drawer,
          { direction },
          createElement(
            DrawerTrigger,
            { render: createElement(Button, { variant: "outline" }) },
            "Open drawer",
          ),
          createElement(
            DrawerContent,
            null,
            createElement(
              DrawerHeader,
              null,
              createElement(DrawerTitle, null, "Drawer title"),
              createElement(DrawerDescription, null, "Drawer description copy"),
            ),
            createElement(
              DrawerFooter,
              null,
              createElement(DrawerClose, { render: createElement(Button, { variant: "outline" }) }, "Close"),
            ),
          ),
        ),
      );

      expect(html).toContain('data-slot="drawer-trigger"');
      expect(html).toContain('aria-expanded="false"');
      expect(html).toContain("Open drawer");
    }
  });

  it("renders header and footer layout slots cleanly", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(DrawerHeader, { className: "text-center" }, "Header area"),
        createElement(DrawerFooter, null, "Footer area"),
      ),
    );

    expect(html).toContain('data-slot="drawer-header"');
    expect(html).toContain("text-center");
    expect(html).toContain('data-slot="drawer-footer"');
    expect(html).toContain("mt-auto");
  });
});
