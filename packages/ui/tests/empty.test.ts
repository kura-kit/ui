import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../src/empty";

describe("Empty", () => {
  it("renders compound empty state slots with icon media raised tile", () => {
    const html = renderToStaticMarkup(
      createElement(
        Empty,
        { className: "border" },
        createElement(
          EmptyHeader,
          null,
          createElement(EmptyMedia, { variant: "icon" }, "icon"),
          createElement(EmptyTitle, null, "No projects yet"),
          createElement(EmptyDescription, null, "Create your first project to get started."),
        ),
        createElement(EmptyContent, null, "Action button"),
      ),
    );

    expect(html).toContain('data-slot="empty"');
    expect(html).toContain('data-slot="empty-header"');
    expect(html).toContain('data-slot="empty-icon"');
    expect(html).toContain('data-variant="icon"');
    expect(html).toContain("surface-raised");
    expect(html).toContain('data-slot="empty-title"');
    expect(html).toContain('data-slot="empty-description"');
    expect(html).toContain('data-slot="empty-content"');
    expect(html).toContain("border-dashed");
    expect(html).toContain("No projects yet");
  });

  it("renders default media variant without raised tile background", () => {
    const html = renderToStaticMarkup(
      createElement(EmptyMedia, null, "media"),
    );

    expect(html).toContain('data-variant="default"');
    expect(html).toContain("bg-transparent");
    expect(html).not.toContain("surface-raised");
  });
});
