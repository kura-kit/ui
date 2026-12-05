"use client";

import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  COMBOBOX_API_ROWS,
  COMBOBOX_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/combobox-api";
import { COMBOBOX_EXAMPLES } from "@/features/design-docs/data/combobox-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
} from "@kura-kit/ui/combobox";
import { Field, FieldError, FieldLabel } from "@kura-kit/ui/field";

const FRAMEWORKS = [
  "Next.js",
  "SvelteKit",
  "Nuxt",
  "Remix",
  "Astro",
  "Vite",
] as const;

const LANGUAGES = [
  "TypeScript",
  "Rust",
  "Go",
  "Python",
  "Swift",
  "Kotlin",
] as const;

const DEPARTMENTS = [
  "Engineering",
  "Product Design",
  "Infrastructure",
  "Security & Compliance",
  "Customer Support",
] as const;

interface TimezoneGroup {
  label: string;
  items: readonly string[];
}

const TIMEZONE_GROUPS: readonly TimezoneGroup[] = [
  {
    label: "Asia-Pacific",
    items: ["UTC+08:00 Beijing", "UTC+09:00 Tokyo", "UTC+08:00 Singapore"],
  },
  {
    label: "Europe & Americas",
    items: ["UTC+00:00 London", "UTC+01:00 Berlin", "UTC-05:00 New York"],
  },
];

export function ComboboxDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={COMBOBOX_EXAMPLES.hero}>
        <div className="w-full max-w-xs">
          <Combobox items={FRAMEWORKS} autoHighlight>
            <ComboboxInput placeholder="Select or search a framework..." showClear />
            <ComboboxContent>
              <ComboboxEmpty>No matching frameworks found</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/combobox">
        <div className="flex flex-col gap-4">
          <CodeBlock code={COMBOBOX_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={COMBOBOX_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="multiple"
            title="Multi-Select Chips"
            level={3}
            description="Enable `multiple` and compose `ComboboxChips`, `ComboboxChip`, and `ComboboxChipsInput` to remove selected tags via the close button or Backspace."
          >
            <PreviewStage code={COMBOBOX_EXAMPLES.multiple}>
              <div className="w-full max-w-sm">
                <Combobox
                  items={LANGUAGES}
                  multiple
                  defaultValue={["TypeScript", "Rust"]}
                  autoHighlight
                >
                  <ComboboxChips>
                    <ComboboxValue>
                      {(values: string[]) =>
                        values.map((value) => (
                          <ComboboxChip key={value}>{value}</ComboboxChip>
                        ))
                      }
                    </ComboboxValue>
                    <ComboboxChipsInput placeholder="Add language..." />
                  </ComboboxChips>
                  <ComboboxContent>
                    <ComboboxEmpty>No matching languages found</ComboboxEmpty>
                    <ComboboxList>
                      {(item: string) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="groups"
            title="Groups & Separators"
            level={3}
            description="Pass grouped data structures and pair with `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, and `ComboboxSeparator` for automatic group-aware filtering."
          >
            <PreviewStage code={COMBOBOX_EXAMPLES.groups}>
              <div className="w-full max-w-xs">
                <Combobox items={TIMEZONE_GROUPS} autoHighlight>
                  <ComboboxInput placeholder="Search timezones..." showClear />
                  <ComboboxContent>
                    <ComboboxEmpty>No matching timezones found</ComboboxEmpty>
                    <ComboboxList>
                      {(group: TimezoneGroup, index: number) => (
                        <ComboboxGroup key={group.label} items={group.items}>
                          {index > 0 ? <ComboboxSeparator /> : null}
                          <ComboboxLabel>{group.label}</ComboboxLabel>
                          <ComboboxCollection>
                            {(item: string) => (
                              <ComboboxItem key={item} value={item}>
                                {item}
                              </ComboboxItem>
                            )}
                          </ComboboxCollection>
                        </ComboboxGroup>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="in-popup"
            title="In-Popup Search"
            level={3}
            description='Pass `ComboboxInput variant="floating"` into the `search` slot of `ComboboxContent` to float the search bar at the top of the popup.'
          >
            <PreviewStage code={COMBOBOX_EXAMPLES.inPopup}>
              <Combobox items={DEPARTMENTS} defaultValue="Engineering" autoHighlight>
                <ComboboxTrigger
                  render={
                    <Button
                      variant="outline"
                      className="w-56 justify-between font-normal"
                    />
                  }
                >
                  <span className="truncate">
                    <ComboboxValue placeholder="Select department" />
                  </span>
                  <span
                    className="icon-[material-symbols--unfold-more-rounded] size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </ComboboxTrigger>
                <ComboboxContent
                  className="w-56"
                  search={
                    <ComboboxInput
                      variant="floating"
                      size="sm"
                      showTrigger={false}
                      placeholder="Filter departments..."
                    />
                  }
                >
                  <ComboboxEmpty>No matching departments</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="states"
            title="Disabled & Invalid States"
            level={3}
            description="Compose with `Field`, `FieldLabel`, and `FieldError` for full disabled styling and `invalid` danger borders and glow."
          >
            <PreviewStage code={COMBOBOX_EXAMPLES.states}>
              <div className="flex w-full max-w-xs flex-col gap-5">
                <Field data-disabled>
                  <FieldLabel htmlFor="cb-disabled">Disabled</FieldLabel>
                  <Combobox items={FRAMEWORKS} defaultValue="Next.js" disabled>
                    <ComboboxInput id="cb-disabled" disabled />
                  </Combobox>
                </Field>

                <Field data-invalid>
                  <FieldLabel htmlFor="cb-invalid" required>
                    Framework
                  </FieldLabel>
                  <Combobox items={FRAMEWORKS}>
                    <ComboboxInput
                      id="cb-invalid"
                      invalid
                      placeholder="Select a framework..."
                    />
                    <ComboboxContent>
                      <ComboboxEmpty>No matching items</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                  <FieldError>Please select a valid framework from the list.</FieldError>
                </Field>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description={'Built on `@base-ui/react/combobox`, automatically managing `role="combobox"`, live accessible result announcements, keyboard navigation, and hidden form inputs.'}
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="Combobox" rows={COMBOBOX_API_ROWS} />
          <ApiTable title="Subcomponents" rows={COMBOBOX_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
