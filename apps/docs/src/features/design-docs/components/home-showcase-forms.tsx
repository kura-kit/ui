"use client";

import { Alert, AlertDescription, AlertTitle } from "@kurakit/ui/alert";
import { Button } from "@kurakit/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@kurakit/ui/field";
import { Input } from "@kurakit/ui/input";
import { Progress } from "@kurakit/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kurakit/ui/select";
import { Skeleton } from "@kurakit/ui/skeleton";
import { Spinner } from "@kurakit/ui/spinner";
import { ShowcaseCard, ShowcaseCardHeader } from "@/features/design-docs/components/home-showcase-card";

const CURRENCIES = { usd: "USD — United States Dollar", eur: "EUR — Euro" } as const;

export function MilestoneCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Set a new milestone"
        description="Define your target and we'll help you pace your savings."
      />
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="showcase-goal">Goal name</FieldLabel>
          <Input id="showcase-goal" placeholder="e.g. New car, home downpayment" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <FieldLabel htmlFor="showcase-amount">Target amount</FieldLabel>
            <Input id="showcase-amount" defaultValue="$15,000" />
          </Field>
          <Field>
            <FieldLabel htmlFor="showcase-date">Target date</FieldLabel>
            <Input id="showcase-date" defaultValue="Dec 2025" />
          </Field>
        </div>
      </FieldGroup>
      <div className="flex flex-col gap-2">
        <Button size="sm" className="w-full">
          Create goal
        </Button>
        <Button size="sm" variant="outline" className="w-full">
          Cancel
        </Button>
      </div>
    </ShowcaseCard>
  );
}

export function PayoutCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Payout threshold"
        description="Set the minimum balance required before a payout is triggered."
        action={
          <Button variant="ghost" size="icon-xs" aria-label="Close">
            <span
              data-icon=""
              className="icon-[material-symbols--close-rounded] size-4"
              aria-hidden="true"
            />
          </Button>
        }
      />
      <Field>
        <FieldLabel htmlFor="showcase-currency">Preferred currency</FieldLabel>
        <Select items={CURRENCIES} defaultValue="usd">
          <SelectTrigger id="showcase-currency" className="w-full">
            <SelectValue placeholder="Select currency" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="usd">USD — United States Dollar</SelectItem>
              <SelectItem value="eur">EUR — Euro</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-muted-foreground">Minimum payout amount</span>
          <span className="text-base font-semibold text-foreground">$2,500.00</span>
        </div>
        <Progress value={25} />
        <div className="flex items-center justify-between text-[11px] text-subtle-foreground">
          <span>$50 (min)</span>
          <span>$10,000 (max)</span>
        </div>
      </div>
      <Field>
        <FieldLabel htmlFor="showcase-notes">Notes</FieldLabel>
        <Input id="showcase-notes" placeholder="Add any notes for this payout configuration" />
        <FieldDescription>Optional, visible to your team only.</FieldDescription>
      </Field>
      <Button size="sm" className="w-full">
        Save threshold
      </Button>
    </ShowcaseCard>
  );
}

export function AccountAccessCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Account access"
        description="Update your credentials or re-authenticate."
      />
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="showcase-email">Email address</FieldLabel>
          <Input id="showcase-email" type="email" defaultValue="artist@studio.inc" />
        </Field>
        <Field>
          <FieldLabel htmlFor="showcase-password">Current password</FieldLabel>
          <Input id="showcase-password" type="password" defaultValue="password1234" />
        </Field>
      </FieldGroup>
      <Button size="sm" variant="outline" className="w-full">
        Update security
      </Button>
      <Alert variant="destructive">
        <span
          data-icon=""
          className="icon-[material-symbols--warning-outline-rounded] size-4"
          aria-hidden="true"
        />
        <AlertTitle>Danger zone</AlertTitle>
        <AlertDescription>
          Archive this account and remove every active session.
        </AlertDescription>
      </Alert>
    </ShowcaseCard>
  );
}

export function NewChatCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="New chat"
        description="How can I help you today?"
        action={
          <Button variant="ghost" size="icon-xs" aria-label="Start over">
            <span
              data-icon=""
              className="icon-[material-symbols--refresh-rounded] size-4"
              aria-hidden="true"
            />
          </Button>
        }
      />
      <div className="flex flex-col items-center gap-3 py-4">
        <Spinner size="sm" aria-hidden="true" />
        <p className="text-sm font-medium text-foreground">Morning, designer!</p>
        <Skeleton className="h-3 w-48 rounded-full" />
        <Skeleton className="h-3 w-36 rounded-full" />
      </div>
      <div className="flex items-center gap-2">
        <Input placeholder="Send a message" className="flex-1" />
        <Button size="icon-sm" aria-label="Send">
          <span
            data-icon=""
            className="icon-[material-symbols--arrow-upward-rounded] size-4"
            aria-hidden="true"
          />
        </Button>
      </div>
    </ShowcaseCard>
  );
}
