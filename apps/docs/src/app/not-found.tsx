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

export default function UiDocsNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Empty className="max-w-lg">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <span
              className="icon-[material-symbols--explore-off-outline-rounded] size-5"
              aria-hidden="true"
            />
          </EmptyMedia>
          <Badge variant="secondary" className="font-mono tabular-nums">
            404
          </Badge>
          <EmptyTitle>Page not found</EmptyTitle>
          <EmptyDescription>
            The page you requested does not exist or has been moved. Please check the URL, or return to the documentation home page.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button render={<Link href="/" />} nativeButton={false}>
              Back to home
            </Button>
            <Button
              variant="outline"
              render={<Link href="/usage" />}
              nativeButton={false}
            >
              Usage
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
