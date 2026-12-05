"use client";

import { Alert, AlertDescription, AlertTitle } from "@kura-kit/ui/alert";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@kura-kit/ui/avatar";
import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import { Checkbox } from "@kura-kit/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@kura-kit/ui/combobox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kura-kit/ui/dialog";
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
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";
import { Field, FieldLabel } from "@kura-kit/ui/field";
import { Input } from "@kura-kit/ui/input";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@kura-kit/ui/item";
import { Label } from "@kura-kit/ui/label";
import { OTPField, OTPFieldGroup, OTPFieldSlot } from "@kura-kit/ui/otp-field";
import { Progress, ProgressLabel, ProgressValue } from "@kura-kit/ui/progress";
import { RadioGroup, RadioGroupItem } from "@kura-kit/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kura-kit/ui/select";
import { Skeleton } from "@kura-kit/ui/skeleton";
import { Spinner } from "@kura-kit/ui/spinner";
import { Switch } from "@kura-kit/ui/switch";
import { toast } from "@kura-kit/ui/toast";
import type { ReactNode } from "react";

export interface ComponentOverviewItem {
  title: string;
  href: string;
  description: string;
  renderPreview: () => ReactNode;
}

const FRAMEWORKS = ["Next.js", "Nuxt", "Remix", "Astro"] as const;
const ROLES = { editor: "Editor", viewer: "Viewer", admin: "Admin" };

export const COMPONENT_OVERVIEW_ITEMS: readonly ComponentOverviewItem[] = [
  {
    title: "Alert",
    href: "/components/alert",
    description: "Inline status notification banner",
    renderPreview: () => (
      <Alert variant="info" className="py-2.5">
        <span
          data-icon=""
          className="icon-[material-symbols--info-outline-rounded]"
          aria-hidden="true"
        />
        <AlertTitle className="text-xs">Configuration synced</AlertTitle>
        <AlertDescription className="text-xs">Changes took effect immediately.</AlertDescription>
      </Alert>
    ),
  },
  {
    title: "Avatar",
    href: "/components/avatar",
    description: "User avatar and avatar group",
    renderPreview: () => (
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback>Alex</AvatarFallback>
          <AvatarBadge className="bg-success" />
        </Avatar>
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>S</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </div>
    ),
  },
  {
    title: "Badge",
    href: "/components/badge",
    description: "Status indicator badge",
    renderPreview: () => (
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Badge>Default</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Healthy</Badge>
        <Badge variant="danger">Error</Badge>
      </div>
    ),
  },
  {
    title: "Button",
    href: "/components/button",
    description: "Interactive action button",
    renderPreview: () => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Button size="sm" variant="destructive">
          Destructive
        </Button>
      </div>
    ),
  },
  {
    title: "Checkbox",
    href: "/components/checkbox",
    description: "Checkbox input control",
    renderPreview: () => (
      <div className="flex items-center gap-4">
        <Label className="cursor-pointer">
          <Checkbox defaultChecked />
          <span>Checked</span>
        </Label>
        <Label className="cursor-pointer">
          <Checkbox indeterminate />
          <span>Indeterminate</span>
        </Label>
      </div>
    ),
  },
  {
    title: "Combobox",
    href: "/components/combobox",
    description: "Searchable dropdown combobox",
    renderPreview: () => (
      <div className="w-full max-w-48">
        <Combobox items={FRAMEWORKS} autoHighlight>
          <ComboboxInput size="sm" placeholder="Search frameworks..." showClear />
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
      </div>
    ),
  },
  {
    title: "Dialog",
    href: "/components/dialog",
    description: "Modal dialog window",
    renderPreview: () => (
      <Dialog>
        <DialogTrigger render={<Button size="sm" variant="outline" />}>
          Open Dialog
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm action</DialogTitle>
            <DialogDescription>This action will apply your current changes.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <DialogClose render={<Button />}>Confirm</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    title: "Drawer",
    href: "/components/drawer",
    description: "Edge slide-out drawer",
    renderPreview: () => (
      <Drawer direction="right">
        <DrawerTrigger render={<Button size="sm" variant="outline" />}>
          Open Drawer
        </DrawerTrigger>
        <DrawerContent showCloseButton>
          <DrawerHeader>
            <DrawerTitle>Drawer Title</DrawerTitle>
            <DrawerDescription>Swipe to dismiss or press Esc to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  },
  {
    title: "Empty",
    href: "/components/empty",
    description: "Empty state placeholder",
    renderPreview: () => (
      <Empty className="gap-1.5 p-2 md:p-2">
        <EmptyHeader className="gap-1">
          <EmptyMedia variant="icon" className="mb-0 size-8">
            <span
              className="icon-[material-symbols--inbox-outline-rounded] size-4"
              aria-hidden="true"
            />
          </EmptyMedia>
          <EmptyTitle className="text-xs">No content</EmptyTitle>
        </EmptyHeader>
      </Empty>
    ),
  },
  {
    title: "Field",
    href: "/components/field",
    description: "Form field container",
    renderPreview: () => (
      <Field className="max-w-48 gap-1.5">
        <FieldLabel htmlFor="overview-field" required>
          Name
        </FieldLabel>
        <Input id="overview-field" size="sm" placeholder="Alex" />
      </Field>
    ),
  },
  {
    title: "Input",
    href: "/components/input",
    description: "Single-line text input",
    renderPreview: () => (
      <div className="w-full max-w-48">
        <Input size="sm" placeholder="Enter text..." />
      </div>
    ),
  },
  {
    title: "Item",
    href: "/components/item",
    description: "Composite list item",
    renderPreview: () => (
      <Item variant="outline" size="xs" className="w-full">
        <ItemMedia variant="icon">
          <span
            data-icon=""
            className="icon-[material-symbols--verified-outline-rounded]"
            aria-hidden="true"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="text-xs">Auto-backup</ItemTitle>
          <ItemDescription className="text-xs">Keep recent snapshots</ItemDescription>
        </ItemContent>
      </Item>
    ),
  },
  {
    title: "Label",
    href: "/components/label",
    description: "Form label",
    renderPreview: () => (
      <div className="flex items-center gap-4">
        <Label required>Name</Label>
        <Label>Email</Label>
        <Label disabled>Disabled</Label>
      </div>
    ),
  },
  {
    title: "OTP Field",
    href: "/components/otp-field",
    description: "One-time verification code input",
    renderPreview: () => (
      <OTPField length={4} size="sm" defaultValue="24">
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
    ),
  },
  {
    title: "Progress",
    href: "/components/progress",
    description: "Progress bar",
    renderPreview: () => (
      <Progress value={68} className="max-w-48">
        <ProgressLabel className="text-xs">Sync progress</ProgressLabel>
        <ProgressValue />
      </Progress>
    ),
  },
  {
    title: "Radio Group",
    href: "/components/radio-group",
    description: "Mutually exclusive radio group",
    renderPreview: () => (
      <RadioGroup defaultValue="default" className="w-fit grid-flow-col gap-4">
        <Label className="cursor-pointer">
          <RadioGroupItem value="default" />
          <span>Default</span>
        </Label>
        <Label className="cursor-pointer">
          <RadioGroupItem value="compact" />
          <span>Compact</span>
        </Label>
      </RadioGroup>
    ),
  },
  {
    title: "Select",
    href: "/components/select",
    description: "Dropdown select control",
    renderPreview: () => (
      <Select items={ROLES} defaultValue="editor">
        <SelectTrigger size="sm" className="w-40">
          <SelectValue placeholder="Select role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="admin">Admin</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  {
    title: "Skeleton",
    href: "/components/skeleton",
    description: "Loading skeleton placeholder",
    renderPreview: () => (
      <div className="flex w-full max-w-44 items-center gap-2.5">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-1.5">
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-2.5 w-1/2" />
        </div>
      </div>
    ),
  },
  {
    title: "Spinner",
    href: "/components/spinner",
    description: "Loading spinner",
    renderPreview: () => (
      <div className="flex items-center gap-3.5 text-accent-text">
        <Spinner size="sm" />
        <Spinner size="default" />
        <Spinner size="lg" />
      </div>
    ),
  },
  {
    title: "Switch",
    href: "/components/switch",
    description: "Toggle switch control",
    renderPreview: () => (
      <div className="flex items-center gap-4">
        <Label className="cursor-pointer">
          <Switch defaultChecked />
          <span>On</span>
        </Label>
        <Switch aria-label="Off state example" />
      </div>
    ),
  },
  {
    title: "Toast",
    href: "/components/toast",
    description: "Floating toast notification",
    renderPreview: () => (
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.success("Changes saved")}
      >
        Show Toast
      </Button>
    ),
  },
];
