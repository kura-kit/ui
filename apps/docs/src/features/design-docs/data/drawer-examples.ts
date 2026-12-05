export const DRAWER_EXAMPLES = {
  hero: `"use client";

import { useState } from "react";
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
} from "@kura-kit/ui/drawer";

export function DrawerDemo() {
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
            <DrawerDescription>Adjust your daily activity target.</DrawerDescription>
          </DrawerHeader>
          <div className="flex items-center justify-center gap-4 px-5 py-6">
            <Button
              variant="outline"
              size="icon"
              aria-label="Decrease goal"
              disabled={goal <= 200}
              onClick={() => setGoal((v) => Math.max(200, v - 10))}
            >
              <span className="icon-[material-symbols--remove-rounded] size-4" aria-hidden="true" />
            </Button>
            <div className="min-w-28 text-center">
              <div className="text-4xl font-bold tracking-tight tabular-nums">
                {goal}
              </div>
              <div className="text-xs text-muted-foreground">kcal / day</div>
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Increase goal"
              disabled={goal >= 600}
              onClick={() => setGoal((v) => Math.min(600, v + 10))}
            >
              <span className="icon-[material-symbols--add-rounded] size-4" aria-hidden="true" />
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
}`,
  importCode: `import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@kura-kit/ui/drawer";`,
  usageCode: `<Drawer>
  <DrawerTrigger render={<Button variant="outline" />}>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Confirm Action</DrawerTitle>
      <DrawerDescription>Review the details below before continuing.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
      <Button>Submit</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  directions: `const DIRECTIONS = [
  { value: "top", label: "Top" },
  { value: "right", label: "Right" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
] as const;

export function DrawerDirections() {
  return (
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
                Swipe opposite the entry direction to dismiss, press Esc, or click the backdrop.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}`,
  scrollable: `<Drawer direction="right">
  <DrawerTrigger render={<Button variant="outline" />}>
    Scrollable Content
  </DrawerTrigger>
  <DrawerContent showCloseButton>
    <DrawerHeader>
      <DrawerTitle>Changelog</DrawerTitle>
      <DrawerDescription>
        The header and footer remain pinned while the middle section scrolls independently.
      </DrawerDescription>
    </DrawerHeader>
    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-2 text-sm leading-relaxed text-muted-foreground">
      {Array.from({ length: 10 }, (_, index) => (
        <p key={index}>
          Entry {index + 1}: Demonstrates smooth scrolling for long text or lists inside the drawer while keeping primary footer actions accessible.
        </p>
      ))}
    </div>
    <DrawerFooter>
      <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
      <DrawerClose render={<Button />}>Got it</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  withForm: `<Drawer direction="right">
  <DrawerTrigger render={<Button variant="outline" />}>
    Edit Profile
  </DrawerTrigger>
  <DrawerContent showCloseButton>
    <DrawerHeader>
      <DrawerTitle>Edit Profile</DrawerTitle>
      <DrawerDescription>Click Save Changes when you finish editing.</DrawerDescription>
    </DrawerHeader>
    <div className="flex-1 overflow-y-auto px-5 py-2">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="drawer-name" required>Name</FieldLabel>
          <Input id="drawer-name" defaultValue="Zhang San" />
        </Field>
        <Field>
          <FieldLabel htmlFor="drawer-email">Email</FieldLabel>
          <Input id="drawer-email" type="email" defaultValue="zhangsan@example.com" />
        </Field>
      </FieldGroup>
    </div>
    <DrawerFooter>
      <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
      <DrawerClose render={<Button />}>Save Changes</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
} as const;
