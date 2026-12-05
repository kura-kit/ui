"use client";

import { useRender } from "@base-ui/react/use-render";
import type { JSX } from "react";

export interface RenderSlotProps {
  defaultTagName: keyof JSX.IntrinsicElements;
  render: useRender.RenderProp<Record<string, never>>;
  slotProps: Record<string, unknown>;
}

/** Internal thin bridge that gives primitives Base UI `render` polymorphism while keeping outer `*Variants` functions RSC-compatible */
export function RenderSlot({
  defaultTagName,
  render,
  slotProps,
}: RenderSlotProps) {
  return useRender({
    defaultTagName,
    render,
    props: slotProps,
  });
}
