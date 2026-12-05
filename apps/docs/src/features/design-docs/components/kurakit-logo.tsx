"use client";

import { cn } from "@kura-kit/ui/cn";
import { useId } from "react";

export interface KuraKitMarkProps {
  className?: string;
}

/** Kura brand rounded dark badge with three-layer metallic folded K emblem. */
export function KuraKitMark({ className }: KuraKitMarkProps) {
  const uid = useId().replace(/:/g, "");
  const ids = {
    bg: `${uid}-bg`,
    lower: `${uid}-lower`,
    upper: `${uid}-upper`,
    stem: `${uid}-stem`,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className={cn("size-6 shrink-0 rounded-[6px]", className)}
    >
      <defs>
        <linearGradient id={ids.bg} x1="64" y1="0" x2="64" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1C1C20" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={ids.lower} x1="58" y1="70" x2="96" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="38%" stopColor="#A1A1AA" />
          <stop offset="100%" stopColor="#E4E4E7" />
        </linearGradient>
        <linearGradient id={ids.upper} x1="52" y1="64" x2="98" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A1A1AA" />
          <stop offset="30%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={ids.stem} x1="35" y1="26" x2="52" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E4E7" />
        </linearGradient>
      </defs>

      <rect width="128" height="128" rx="28" fill={`url(#${ids.bg})`} />
      <path d="M64 64 L102 102 H78 L52 76 Z" fill={`url(#${ids.lower})`} />
      <path d="M78 26 H102 L52 76 V52 Z" fill={`url(#${ids.upper})`} />
      <path d="M35 26 H52 V102 H35 Z" fill={`url(#${ids.stem})`} />
    </svg>
  );
}

export interface KuraKitLogoProps {
  className?: string;
}

export function KuraKitLogo({ className }: KuraKitLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <KuraKitMark />
      <span className="inline-flex items-baseline text-sm tracking-tight">
        <span className="font-semibold text-foreground">Kura</span>
        <span className="font-medium text-muted-foreground">Kit</span>
      </span>
    </span>
  );
}
