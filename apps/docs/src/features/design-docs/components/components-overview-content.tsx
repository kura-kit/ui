"use client";

import { COMPONENT_OVERVIEW_ITEMS } from "@/features/design-docs/components/component-gallery-previews";
import Link from "next/link";

export function ComponentsOverviewContent() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {COMPONENT_OVERVIEW_ITEMS.map((item) => (
        <div
          key={item.href}
          className="surface-raised flex flex-col overflow-hidden rounded-[var(--radius-card)]"
        >
          <div className="flex min-h-36 flex-1 items-center justify-center border-b border-border/70 bg-background/45 p-4">
            {item.renderPreview()}
          </div>
          <Link
            href={item.href}
            className="group flex items-center justify-between gap-2 px-4 py-3 outline-none transition-colors hover:bg-surface-muted/40 focus-visible:bg-surface-muted/50"
          >
            <div className="min-w-0">
              <h2 className="text-sm leading-5 font-semibold text-foreground">
                {item.title}
              </h2>
              <p className="truncate text-xs text-muted-foreground">
                {item.description}
              </p>
            </div>
            <span
              className="icon-[material-symbols--arrow-forward-rounded] size-4 shrink-0 text-subtle-foreground transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      ))}
    </div>
  );
}
