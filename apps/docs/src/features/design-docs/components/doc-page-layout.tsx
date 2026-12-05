import Link from "next/link";
import type { ReactNode } from "react";
import { DocText } from "@/features/design-docs/components/doc-text";
import { DocToc, type TocItem } from "@/features/design-docs/components/doc-toc";
import { getAdjacentNavItems } from "@/features/design-docs/data/nav";
import { badgeVariants } from "@kura-kit/ui/badge";
import { buttonVariants } from "@kura-kit/ui/button";

export interface DocHeaderLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface DocPageLayoutProps {
  group: string;
  title: string;
  description: string;
  pathname: string;
  toc?: readonly TocItem[];
  links?: readonly DocHeaderLink[];
  children: ReactNode;
}

function HeaderResourceLinks({ links }: { links: readonly DocHeaderLink[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {links.map((link) => {
        const classes = badgeVariants({
          variant: "secondary",
          className:
            "rimglass-interactive gap-1 px-2.5 py-1 text-xs font-medium hover:bg-surface-muted/80",
        });

        if (link.external) {
          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={classes}
            >
              <span>{link.label}</span>
              <span
                data-icon="inline-end"
                className="icon-[material-symbols--arrow-outward-rounded] size-3.5 text-muted-foreground"
                aria-hidden="true"
              />
            </a>
          );
        }

        return (
          <a key={link.href} href={link.href} className={classes}>
            <span>{link.label}</span>
          </a>
        );
      })}
    </div>
  );
}

export function DocPageLayout({
  group,
  title,
  description,
  pathname,
  toc,
  links,
  children,
}: DocPageLayoutProps) {
  const { prev, next } = getAdjacentNavItems(pathname);
  const hasToc = Boolean(toc && toc.length > 0);

  return (
    <div className="flex min-h-screen w-full items-start justify-between">
      <main
        className={`mx-auto w-full min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10 ${hasToc ? "max-w-3xl" : "max-w-5xl"}`}
      >
        <header className="mb-8 flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-medium text-subtle-foreground">{group}</p>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
            </div>

            {prev || next ? (
              <div className="flex shrink-0 items-center gap-1.5 pt-4">
                {prev ? (
                  <Link
                    href={prev.href}
                    title={prev.title}
                    aria-label={`Previous: ${prev.title}`}
                    className={buttonVariants({ variant: "outline", size: "icon-sm" })}
                  >
                    <span
                      className="icon-[material-symbols--arrow-back-rounded] size-4"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
                {next ? (
                  <Link
                    href={next.href}
                    title={next.title}
                    aria-label={`Next: ${next.title}`}
                    className={buttonVariants({ variant: "outline", size: "icon-sm" })}
                  >
                    <span
                      className="icon-[material-symbols--arrow-forward-rounded] size-4"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>

          {description ? (
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              <DocText text={description} />
            </p>
          ) : null}

          {links && links.length > 0 ? <HeaderResourceLinks links={links} /> : null}
        </header>

        <div className="flex flex-col gap-12">{children}</div>

        <footer className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-6">
          <div>
            {prev ? (
              <Link
                href={prev.href}
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-auto! min-w-36 flex-col! items-start! gap-0.5! rounded-[var(--radius-card)] px-4! py-2.5! text-left",
                })}
              >
                <span className="inline-flex items-center gap-1 text-xs font-normal text-subtle-foreground">
                  <span
                    className="icon-[material-symbols--arrow-back-rounded] size-3.5"
                    aria-hidden="true"
                  />
                  Back
                </span>
                <span className="text-sm font-medium text-foreground">
                  {prev.title}
                </span>
              </Link>
            ) : null}
          </div>
          <div>
            {next ? (
              <Link
                href={next.href}
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-auto! min-w-36 flex-col! items-end! gap-0.5! rounded-[var(--radius-card)] px-4! py-2.5! text-right",
                })}
              >
                <span className="inline-flex items-center gap-1 text-xs font-normal text-subtle-foreground">
                  Next
                  <span
                    className="icon-[material-symbols--arrow-forward-rounded] size-3.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </div>
        </footer>
      </main>

      {hasToc && toc ? <DocToc items={toc} /> : null}
    </div>
  );
}
