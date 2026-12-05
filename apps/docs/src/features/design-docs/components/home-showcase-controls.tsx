"use client";

import { Badge } from "@kurakit/ui/badge";
import { Button } from "@kurakit/ui/button";
import { Checkbox } from "@kurakit/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kurakit/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@kurakit/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@kurakit/ui/input-group";
import { Input } from "@kurakit/ui/input";
import { Item, ItemContent, ItemGroup, ItemMedia, ItemTitle } from "@kurakit/ui/item";
import { Label } from "@kurakit/ui/label";
import { OTPField, OTPFieldGroup, OTPFieldSlot } from "@kurakit/ui/otp-field";
import { RadioGroup, RadioGroupItem } from "@kurakit/ui/radio-group";
import { Switch } from "@kurakit/ui/switch";
import { ShowcaseCard, ShowcaseCardHeader } from "@/features/design-docs/components/home-showcase-card";

const NAV_GROUPS = [
  {
    label: "Planning",
    items: [
      { icon: "description", title: "Documents" },
      { icon: "account-balance-wallet", title: "Budget" },
      { icon: "bar-chart", title: "Reports" },
      { icon: "flag", title: "Goals" },
      { icon: "calendar-today", title: "Calendar" },
    ],
  },
  {
    label: "Support",
    items: [
      { icon: "help", title: "Help Center" },
      { icon: "menu-book", title: "Docs" },
      { icon: "mail", title: "Contact Us" },
      { icon: "check-circle", title: "Status" },
      { icon: "groups", title: "Community" },
    ],
  },
] as const;

const NOTIFICATIONS = [
  { title: "Transaction alerts", description: "Deposits, withdrawals and transfers.", checked: true },
  { title: "Security alerts", description: "Login attempts and account changes.", checked: true },
  { title: "Goal milestones", description: "Updates at 25%, 50%, 75% and 100%.", checked: false },
  { title: "Market updates", description: "Daily portfolio summary and price alerts.", checked: false },
] as const;

export function ControlsCard() {
  return (
    <ShowcaseCard>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">
          Button
          <span
            data-icon=""
            className="icon-[material-symbols--arrow-forward-rounded] size-4"
            aria-hidden="true"
          />
        </Button>
        <Button size="sm" variant="secondary">
          Secondary
        </Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
      </div>

      <InputGroup>
        <InputGroupAddon>
          <span
            data-icon=""
            className="icon-[material-symbols--search-rounded] size-4"
            aria-hidden="true"
          />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search" />
      </InputGroup>

      <Input placeholder="Message" />

      <div className="flex flex-wrap items-center gap-2">
        <Badge>Badge</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>

      <div className="flex items-center gap-4">
        <RadioGroup defaultValue="monthly" className="w-fit">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="monthly" id="showcase-monthly" />
            <Label htmlFor="showcase-monthly" className="text-xs">
              Monthly
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yearly" id="showcase-yearly" />
            <Label htmlFor="showcase-yearly" className="text-xs">
              Yearly
            </Label>
          </div>
        </RadioGroup>
        <Checkbox defaultChecked aria-label="Include archived items" />
        <Switch defaultChecked aria-label="Enable sync" />
      </div>

      <Dialog>
        <DialogTrigger render={<Button variant="outline" size="sm" />}>
          Alert Dialog
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete project?</DialogTitle>
            <DialogDescription>
              This removes the project and all of its documents.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant="destructive" />}>Delete</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ShowcaseCard>
  );
}

export function PlanningNavCard() {
  return (
    <ShowcaseCard className="gap-5">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-2 text-xs font-medium text-subtle-foreground">{group.label}</p>
          <ItemGroup>
            {group.items.map((item) => (
              <Item key={item.title} size="sm" variant="muted">
                <ItemMedia variant="icon">
                  <span
                    data-icon=""
                    className={`icon-[material-symbols--${item.icon}-rounded] size-4`}
                    aria-hidden="true"
                  />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{item.title}</ItemTitle>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </div>
      ))}
    </ShowcaseCard>
  );
}

export function ConnectDeviceCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Connect your device"
        description="Enter the four-digit code shown on your other device."
      />
      <OTPField length={4} defaultValue="2489">
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
      <Button size="sm" className="w-full">
        Verify code
      </Button>
    </ShowcaseCard>
  );
}

export function NotificationsCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Notifications"
        description="Choose which email and push alerts you want to receive."
      />
      <div className="flex flex-col gap-3">
        {NOTIFICATIONS.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <Checkbox
              id={`showcase-${item.title}`}
              defaultChecked={item.checked}
              className="mt-0.5"
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <Label htmlFor={`showcase-${item.title}`} className="text-xs">
                {item.title}
              </Label>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Button size="sm" className="w-full">
        Save preferences
      </Button>
    </ShowcaseCard>
  );
}

export function DistributeCard() {
  return (
    <ShowcaseCard className="p-0">
      <Empty className="border-0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <span
              className="icon-[material-symbols--add-rounded] size-5"
              aria-hidden="true"
            />
          </EmptyMedia>
          <EmptyTitle>Distribute track</EmptyTitle>
          <EmptyDescription>
            Upload your first master to start reaching listeners.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Create release</Button>
        </EmptyContent>
      </Empty>
    </ShowcaseCard>
  );
}
