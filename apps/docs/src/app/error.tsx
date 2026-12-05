"use client";

import { Badge } from "@kura-kit/ui/badge";
import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";
import Link from "next/link";

export default function UiDocsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Empty className="max-w-lg">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <span
              className="icon-[material-symbols--error-outline-rounded] size-5 text-danger-text"
              aria-hidden="true"
            />
          </EmptyMedia>
          <Badge variant="danger" className="font-mono tabular-nums">
            500
          </Badge>
          <EmptyTitle>Failed to load page</EmptyTitle>
          <EmptyDescription>
            An unexpected error occurred while rendering this page. Please try reloading, or return to the home page to continue browsing.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button onClick={reset}>Reload</Button>
            <Button
              variant="outline"
              render={<Link href="/" />}
              nativeButton={false}
            >
              Back to home
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
