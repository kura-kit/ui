export const COMBOBOX_EXAMPLES = {
  hero: `"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@kura-kit/ui/combobox";

const FRAMEWORKS = [
  "Next.js",
  "SvelteKit",
  "Nuxt",
  "Remix",
  "Astro",
  "Vite",
] as const;

export function ComboboxDemo() {
  return (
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
  );
}`,
  importCode: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@kura-kit/ui/combobox";`,
  usageCode: `<Combobox items={items}>
  <ComboboxInput placeholder="Search options..." />
  <ComboboxContent>
    <ComboboxEmpty>No matching results</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  multiple: `"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@kura-kit/ui/combobox";

const LANGUAGES = [
  "TypeScript",
  "Rust",
  "Go",
  "Python",
  "Swift",
  "Kotlin",
] as const;

export function ComboboxMultiple() {
  return (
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
  );
}`,
  groups: `const TIMEZONE_GROUPS = [
  {
    label: "Asia-Pacific",
    items: ["UTC+08:00 Beijing", "UTC+09:00 Tokyo", "UTC+08:00 Singapore"],
  },
  {
    label: "Europe & Americas",
    items: ["UTC+00:00 London", "UTC+01:00 Berlin", "UTC-05:00 New York"],
  },
] as const;

export function ComboboxGroups() {
  return (
    <div className="w-full max-w-xs">
      <Combobox items={TIMEZONE_GROUPS} autoHighlight>
        <ComboboxInput placeholder="Search timezones..." showClear />
        <ComboboxContent>
          <ComboboxEmpty>No matching timezones found</ComboboxEmpty>
          <ComboboxList>
            {(group: (typeof TIMEZONE_GROUPS)[number], index: number) => (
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
  );
}`,
  inPopup: `<Combobox items={DEPARTMENTS} defaultValue="Engineering" autoHighlight>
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
</Combobox>`,
  states: `<div className="flex w-full max-w-xs flex-col gap-5">
  <Field data-disabled>
    <FieldLabel htmlFor="cb-disabled">Disabled</FieldLabel>
    <Combobox items={FRAMEWORKS} defaultValue="Next.js" disabled>
      <ComboboxInput id="cb-disabled" disabled />
    </Combobox>
  </Field>

  <Field data-invalid>
    <FieldLabel htmlFor="cb-invalid" required>Framework</FieldLabel>
    <Combobox items={FRAMEWORKS}>
      <ComboboxInput id="cb-invalid" invalid placeholder="Select a framework..." />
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
</div>`,
} as const;
