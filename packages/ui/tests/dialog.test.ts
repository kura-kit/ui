import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "../src/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../src/dialog";

describe("Dialog", () => {
  it("renders trigger with Base UI render composition and ARIA attributes", () => {
    const html = renderToStaticMarkup(
      createElement(
        Dialog,
        null,
        createElement(
          DialogTrigger,
          { render: createElement(Button, { variant: "outline" }) },
          "Open dialog",
        ),
        createElement(
          DialogContent,
          null,
          createElement(
            DialogHeader,
            null,
            createElement(DialogTitle, null, "Edit profile"),
            createElement(DialogDescription, null, "Click save after making your changes."),
          ),
          createElement(
            DialogFooter,
            null,
            createElement(
              DialogClose,
              { render: createElement(Button, { variant: "outline" }) },
              "Cancel",
            ),
          ),
        ),
      ),
    );

    expect(html).toContain('data-slot="dialog-trigger"');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("Open dialog");
  });

  it("renders DialogHeader and DialogFooter with optional built-in close button", () => {
    const html = renderToStaticMarkup(
      createElement(
        Dialog,
        null,
        createElement(DialogHeader, null, "Header"),
        createElement(DialogFooter, { showCloseButton: true, closeLabel: "Back" }, "Actions"),
      ),
    );

    expect(html).toContain('data-slot="dialog-header"');
    expect(html).toContain('data-slot="dialog-footer"');
    expect(html).toContain('data-slot="dialog-close"');
    expect(html).toContain("Back");
    expect(html).toContain("Actions");
  });
});
