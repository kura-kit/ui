"use client";

import { Badge } from "@kurakit/ui/badge";
import { Button } from "@kurakit/ui/button";
import { ShowcaseCard, ShowcaseCardHeader } from "@/features/design-docs/components/home-showcase-card";

const BARS = [
  { month: "Dec", value: 45 },
  { month: "Jan", value: 72 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 84 },
  { month: "Apr", value: 63 },
  { month: "May", value: 91 },
] as const;

const BALANCE_ROWS = [
  { label: "Net royalties", value: "$1,248.75" },
  { label: "Processing fee", value: "-$37.46" },
  { label: "Total ready to claim", value: "$1,211.29" },
] as const;

export function ContributionCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Contribution history"
        description="Last 6 months of activity"
      />
      <div className="flex h-32 items-end gap-2">
        {BARS.map((bar) => (
          <div key={bar.month} className="flex h-full flex-1 flex-col justify-end gap-2">
            <div
              className="w-full rounded-[var(--radius-control)] bg-foreground/20"
              style={{ height: `${bar.value}%` }}
            />
            <span className="text-center text-[11px] text-subtle-foreground">
              {bar.month}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-control)] bg-foreground/[0.06] p-3">
          <p className="text-[11px] uppercase tracking-wider text-subtle-foreground">
            Upcoming
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground">May 2024</p>
          <p className="text-xs text-muted-foreground">Scheduled</p>
        </div>
        <div className="rounded-[var(--radius-control)] bg-foreground/[0.06] p-3">
          <p className="text-[11px] uppercase tracking-wider text-subtle-foreground">
            Savings plan
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground">Accelerated</p>
          <p className="text-xs text-muted-foreground">Recurring</p>
        </div>
      </div>
    </ShowcaseCard>
  );
}

export function BalanceCard() {
  return (
    <ShowcaseCard>
      <div className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground">Claimable balance</p>
        <p className="text-2xl font-semibold tracking-tight text-foreground">
          $1,211.29
        </p>
        <Badge variant="warning" className="mt-1 w-fit">
          Pending setup
        </Badge>
      </div>
      <div className="flex flex-col divide-y divide-border/70 text-xs">
        {BALANCE_ROWS.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">{row.label}</span>
            <span className="text-foreground">{row.value}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Once your bank is connected, balances over $10.00 are automatically
        eligible for monthly distribution.
      </p>
    </ShowcaseCard>
  );
}

export function AnalyticsCard() {
  return (
    <ShowcaseCard>
      <ShowcaseCardHeader
        title="Analytics"
        action={
          <Button variant="outline" size="xs">
            View analytics
          </Button>
        }
      />
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">418.2K viewers</span>
        <Badge variant="success">+10%</Badge>
      </div>
      <svg
        viewBox="0 0 200 48"
        className="h-12 w-full text-muted-foreground"
        fill="none"
        aria-hidden="true"
      >
        <polyline
          points="0,34 30,26 60,30 90,16 120,22 150,10 200,18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </ShowcaseCard>
  );
}
