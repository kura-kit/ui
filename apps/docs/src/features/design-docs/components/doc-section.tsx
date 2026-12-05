import type { ReactNode } from "react";
import { DocText } from "@/features/design-docs/components/doc-text";
import { cn } from "@kura-kit/ui/cn";

export interface DocSectionProps {
  id: string;
  title: string;
  description?: string;
  tag?: string;
  level?: 2 | 3;
  children: ReactNode;
}

export function DocSection({
  id,
  title,
  description,
  tag,
  level = 2,
  children,
}: DocSectionProps) {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-14 flex flex-col",
        level === 3 ? "gap-3.5" : "gap-5",
      )}
    >
      <div className="flex flex-col gap-1.5">
        <div
          className={cn(
            "flex flex-wrap items-baseline justify-between gap-2",
            level === 2 && "border-b border-border pb-2.5",
          )}
        >
          <Heading
            className={cn(
              "tracking-tight text-foreground",
              level === 3 ? "text-base font-semibold" : "text-xl font-semibold",
            )}
          >
            <a
              href={`#${id}`}
              className="group relative inline-flex items-center hover:text-accent-text"
            >
              <span
                aria-hidden="true"
                className="absolute -left-4.5 font-mono text-sm font-normal text-subtle-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                #
              </span>
              <span>{title}</span>
            </a>
          </Heading>
          {tag ? (
            <code className="font-mono text-xs text-subtle-foreground">{tag}</code>
          ) : null}
        </div>
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            <DocText text={description} />
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
