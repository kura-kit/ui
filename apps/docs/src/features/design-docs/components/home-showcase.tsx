"use client";

import type { ReactNode } from "react";
import {
  ConnectDeviceCard,
  ControlsCard,
  DistributeCard,
  NotificationsCard,
  PlanningNavCard,
} from "@/features/design-docs/components/home-showcase-controls";
import {
  AnalyticsCard,
  BalanceCard,
  ContributionCard,
} from "@/features/design-docs/components/home-showcase-data";
import {
  AccountAccessCard,
  MilestoneCard,
  NewChatCard,
  PayoutCard,
} from "@/features/design-docs/components/home-showcase-forms";

const COLUMNS: readonly (readonly ReactNode[])[] = [
  [<ControlsCard key="controls" />, <PlanningNavCard key="planning" />],
  [<ContributionCard key="contribution" />, <BalanceCard key="balance" />],
  [<MilestoneCard key="milestone" />, <PayoutCard key="payout" />],
  [<ConnectDeviceCard key="connect" />, <NewChatCard key="chat" />, <AccountAccessCard key="access" />],
  [<AnalyticsCard key="analytics" />, <NotificationsCard key="notifications" />, <DistributeCard key="distribute" />],
];

export function HomeShowcase() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {COLUMNS.map((column, index) => (
        <div key={index} className="flex flex-col gap-4">
          {column}
        </div>
      ))}
    </div>
  );
}
