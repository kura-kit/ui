"use client";

import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  DRAWER_API_ROWS,
  DRAWER_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/drawer-api";
import { DRAWER_EXAMPLES } from "@/features/design-docs/data/drawer-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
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
} from "@kura-kit/ui/drawer";
import { Field, FieldGroup, FieldLabel } from "@kura-kit/ui/field";
import { Input } from "@kura-kit/ui/input";
import { useState } from "react";

const DIRECTIONS: ReadonlyArray<{ value: DrawerDirection; label: string }> = [
  { value: "top", label: "Top" },
  { value: "right", label: "Right" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
];

function HeroDrawerDemo() {
  const [goal, setGoal] = useState(350);

  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open Drawer
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Daily Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>
          <div className="flex items-center justify-center gap-4 px-5 py-6">
            <Button
              variant="outline"
              size="icon"
              aria-label="Decrease goal"
              disabled={goal <= 200}
              onClick={() => setGoal((v) => Math.max(200, v - 10))}
            >
              <span
                className="icon-[material-symbols--remove-rounded] size-4"
                aria-hidden="true"
              />
            </Button>
            <div className="min-w-28 text-center">
              <div className="text-4xl font-bold tracking-tight tabular-nums">
                {goal}
              </div>
              <div className="text-xs text-muted-foreground">Calories / day</div>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Increase goal"
              disabled={goal >= 600}
              onClick={() => setGoal((v) => Math.min(600, v + 10))}
            >
              <span
                className="icon-[material-symbols--add-rounded] size-4"
                aria-hidden="true"
              />
            </Button>
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
            <DrawerClose render={<Button />}>Submit</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function DrawerDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={DRAWER_EXAMPLES.hero}>
        <HeroDrawerDemo />
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/drawer">
        <div className="flex flex-col gap-4">
          <CodeBlock code={DRAWER_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={DRAWER_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="directions"
            title="Directions"
            level={3}
            description="Supports `top`, `right`, `bottom`, and `left` via `direction`, automatically binding symmetric swipe-to-dismiss gestures."
          >
            <PreviewStage code={DRAWER_EXAMPLES.directions}>
              <div className="flex flex-wrap items-center gap-2">
                {DIRECTIONS.map((item) => (
                  <Drawer key={item.value} direction={item.value}>
                    <DrawerTrigger render={<Button variant="outline" />}>
                      {item.label}
                    </DrawerTrigger>
                    <DrawerContent showCloseButton>
                      <DrawerHeader>
                        <DrawerTitle>{item.label} Drawer</DrawerTitle>
                        <DrawerDescription>
                          Swipe in the opposite direction to dismiss, press Esc, or click the backdrop to close.
                        </DrawerDescription>
                      </DrawerHeader>
                      <DrawerFooter>
                        <DrawerClose render={<Button variant="outline" />}>
                          Close
                        </DrawerClose>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                ))}
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="scrollable"
            title="Scrollable Content"
            level={3}
            description="Place a `flex-1 overflow-y-auto` container between `DrawerHeader` and `DrawerFooter` to keep the title and primary actions pinned."
          >
            <PreviewStage code={DRAWER_EXAMPLES.scrollable}>
              <Drawer direction="right">
                <DrawerTrigger render={<Button variant="outline" />}>
                  View Long Content
                </DrawerTrigger>
                <DrawerContent showCloseButton>
                  <DrawerHeader>
                    <DrawerTitle>Changelog</DrawerTitle>
                    <DrawerDescription>
                      Header and footer stay fixed while the middle region scrolls independently.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="flex-1 space-y-4 overflow-y-auto px-5 py-2 text-sm leading-relaxed text-muted-foreground">
                    {Array.from({ length: 10 }, (_, index) => (
                      <p key={index}>
                        Entry {index + 1}: Demonstrates smooth scrolling for long text or lists inside the drawer while keeping primary actions within reach.
                      </p>
                    ))}
                  </div>
                  <DrawerFooter>
                    <DrawerClose render={<Button variant="outline" />}>
                      Close
                    </DrawerClose>
                    <DrawerClose render={<Button />}>Got it</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="with-form"
            title="With Form"
            level={3}
            description="Following the single-layer glass guideline, controls inside the drawer use solid raised and standard button styles."
          >
            <PreviewStage code={DRAWER_EXAMPLES.withForm}>
              <Drawer direction="right">
                <DrawerTrigger render={<Button variant="outline" />}>
                  Edit Profile
                </DrawerTrigger>
                <DrawerContent showCloseButton>
                  <DrawerHeader>
                    <DrawerTitle>Edit Profile</DrawerTitle>
                    <DrawerDescription>
                      Click Save changes when you&apos;re done updating your details.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="flex-1 overflow-y-auto px-5 py-2">
                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="drawer-name" required>
                          Name
                        </FieldLabel>
                        <Input id="drawer-name" defaultValue="Alex Chen" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="drawer-email">Email</FieldLabel>
                        <Input
                          id="drawer-email"
                          type="email"
                          defaultValue="alex@example.com"
                        />
                      </Field>
                    </FieldGroup>
                  </div>
                  <DrawerFooter>
                    <DrawerClose render={<Button variant="outline" />}>
                      Cancel
                    </DrawerClose>
                    <DrawerClose render={<Button />}>Save changes</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/drawer` gesture primitives with real-time drag tracking, release velocity, backdrop opacity sync, focus trapping, and accessible fallbacks."
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="Drawer" rows={DRAWER_API_ROWS} />
          <ApiTable title="Subcomponents" rows={DRAWER_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
