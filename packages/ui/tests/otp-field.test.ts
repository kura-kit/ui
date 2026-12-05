import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
  type OTPFieldSize,
} from "../src/otp-field";

describe("OTPField", () => {
  it("renders slots across sizes with groups, separator, one-time-code autocomplete, and defaultValue", () => {
    const sizes: OTPFieldSize[] = ["sm", "default", "lg"];
    const expectedSizes = { sm: "size-9", default: "size-10", lg: "size-12" };

    for (const size of sizes) {
      const html = renderToStaticMarkup(
        createElement(
          OTPField,
          { length: 6, size, name: "otp", defaultValue: "123456" },
          createElement(
            OTPFieldGroup,
            null,
            createElement(OTPFieldSlot, null),
            createElement(OTPFieldSlot, null),
            createElement(OTPFieldSlot, null),
          ),
          createElement(OTPFieldSeparator, null),
          createElement(
            OTPFieldGroup,
            { variant: "joined" },
            createElement(OTPFieldSlot, null),
            createElement(OTPFieldSlot, null),
            createElement(OTPFieldSlot, null),
          ),
        ),
      );

      expect(html).toContain('data-slot="otp-field"');
      expect(html).toContain(`data-size="${size}"`);
      expect(html).toContain(expectedSizes[size]);
      expect(html).toContain('data-slot="otp-field-group"');
      expect(html).toContain('data-variant="separated"');
      expect(html).toContain('data-variant="joined"');
      expect(html).toContain('data-slot="otp-field-slot"');
      expect(html).toContain('data-slot="otp-field-separator"');
      expect(html).toContain("surface-raised");
      expect(html).toContain("selection:bg-transparent");
      expect(html).toContain("selection:text-foreground");
      expect(html).toMatch(/autocomplete="one-time-code"/i);
      expect(html).toContain('name="otp"');
      expect(html).not.toContain("rimglass");
    }
  });

  it("propagates invalid, disabled, readonly, and mask attributes to slots", () => {
    const html = renderToStaticMarkup(
      createElement(
        OTPField,
        {
          length: 4,
          mask: true,
          invalid: true,
          disabled: true,
          readOnly: true,
          validationType: "alphanumeric",
        },
        createElement(OTPFieldSlot, null),
        createElement(OTPFieldSlot, null),
        createElement(OTPFieldSlot, null),
        createElement(OTPFieldSlot, null),
      ),
    );

    expect(html).toContain('type="password"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('data-invalid=""');
    expect(html).toContain('data-disabled=""');
    expect(html).toContain('data-readonly=""');
  });
});
