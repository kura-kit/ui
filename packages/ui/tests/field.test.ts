import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  fieldVariants,
  type FieldOrientation,
} from "../src/field";

describe("fieldVariants", () => {
  const orientations: FieldOrientation[] = [
    "vertical",
    "horizontal",
    "responsive",
  ];

  it("produces layout classes for every orientation without rimglass", () => {
    for (const orientation of orientations) {
      const cls = fieldVariants({ orientation });
      expect(cls).toContain("group/field");
      expect(cls).not.toContain("rimglass");
      if (orientation === "vertical") {
        expect(cls).toContain("flex-col");
      } else if (orientation === "horizontal") {
        expect(cls).toContain("flex-row");
      } else {
        expect(cls).toContain("@md/field-group:flex-row");
      }
    }
  });
});

describe("Field compound components", () => {
  it("renders fieldset, legend variants, container-query group, content, label, title, and description", () => {
    const html = renderToStaticMarkup(
      createElement(
        FieldSet,
        null,
        createElement(FieldLegend, null, "Profile"),
        createElement(FieldDescription, null, "Manage your public account details."),
        createElement(
          FieldGroup,
          null,
          createElement(
            Field,
            { orientation: "horizontal" },
            createElement(
              FieldContent,
              null,
              createElement(FieldLabel, { htmlFor: "username", required: true }, "Username"),
              createElement(FieldTitle, null, "Public handle"),
              createElement(FieldDescription, null, "Choose a unique username."),
            ),
          ),
        ),
        createElement(FieldLegend, { variant: "label" }, "Preferences"),
      ),
    );

    expect(html).toContain("<fieldset");
    expect(html).toContain('data-slot="field-set"');
    expect(html).toContain('data-slot="field-legend"');
    expect(html).toContain('data-variant="legend"');
    expect(html).toContain('data-variant="label"');
    expect(html).toContain('data-slot="field-group"');
    expect(html).toContain("@container/field-group");
    expect(html).toContain('role="group"');
    expect(html).toContain('data-slot="field"');
    expect(html).toContain('data-orientation="horizontal"');
    expect(html).toContain('data-slot="field-content"');
    expect(html).toContain('data-slot="field-label"');
    expect(html).toContain("has-data-[slot=field]:surface-raised");
    expect(html).toContain('data-slot="field-title"');
    expect(html).toContain('data-slot="field-description"');
  });

  it("normalizes invalid and disabled flags from props and data attributes", () => {
    const invalidHtml = renderToStaticMarkup(
      createElement(Field, { "data-invalid": true, disabled: true }, "Field"),
    );
    expect(invalidHtml).toContain('data-invalid="true"');
    expect(invalidHtml).toContain('data-disabled="true"');

    const validHtml = renderToStaticMarkup(
      createElement(Field, { "data-invalid": false, "data-disabled": false }, "Field"),
    );
    expect(validHtml).not.toContain("data-invalid");
    expect(validHtml).not.toContain("data-disabled");
  });

  it("renders FieldSeparator with and without inline text content", () => {
    const bareHtml = renderToStaticMarkup(createElement(FieldSeparator, null));
    expect(bareHtml).toContain('data-slot="field-separator"');
    expect(bareHtml).toContain('data-content="false"');
    expect(bareHtml).toContain('role="separator"');
    expect(bareHtml).not.toContain('data-slot="field-separator-content"');

    const labeledHtml = renderToStaticMarkup(
      createElement(FieldSeparator, null, "Or continue with"),
    );
    expect(labeledHtml).toContain('data-content="true"');
    expect(labeledHtml).toContain('data-slot="field-separator-content"');
    expect(labeledHtml).toContain("Or continue with");
  });

  it("deduplicates FieldError errors and returns empty markup when no errors exist", () => {
    expect(renderToStaticMarkup(createElement(FieldError, null))).toBe("");
    expect(
      renderToStaticMarkup(createElement(FieldError, { errors: [undefined, {}] })),
    ).toBe("");

    const singleHtml = renderToStaticMarkup(
      createElement(FieldError, {
        errors: [{ message: "Required" }, { message: "Required" }],
      }),
    );
    expect(singleHtml).toContain('role="alert"');
    expect(singleHtml).toContain('data-slot="field-error"');
    expect(singleHtml).toContain("Required");
    expect(singleHtml).not.toContain("<ul");

    const multiHtml = renderToStaticMarkup(
      createElement(FieldError, {
        errors: [
          { message: "Must be at least 8 characters." },
          { message: "Must include a number." },
          { message: "Must be at least 8 characters." },
        ],
      }),
    );
    expect(multiHtml).toContain("<ul");
    expect(multiHtml.match(/<li/g)).toHaveLength(2);

    const childrenHtml = renderToStaticMarkup(
      createElement(FieldError, null, "Choose another username."),
    );
    expect(childrenHtml).toContain("Choose another username.");
  });
});
