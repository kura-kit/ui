export const EMPTY_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";

export function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <span
            className="icon-[material-symbols--folder-open-outline-rounded] size-5"
            aria-hidden="true"
          />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          This workspace doesn't have any projects yet. Create one to get started.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button>New Project</Button>
          <Button variant="outline">Import Template</Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}`,
  importCode: `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";`,
  usageCode: `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <span className="icon-[material-symbols--inbox-outline-rounded] size-5" aria-hidden="true" />
    </EmptyMedia>
    <EmptyTitle>No content</EmptyTitle>
    <EmptyDescription>No records match the current filters.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button size="sm">Reset Filters</Button>
  </EmptyContent>
</Empty>`,
  outline: `import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";

export function EmptyOutline() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <span
            className="icon-[material-symbols--cloud-upload-outline-rounded] size-5"
            aria-hidden="true"
          />
        </EmptyMedia>
        <EmptyTitle>No files uploaded</EmptyTitle>
        <EmptyDescription>
          Drag and drop files into the dashed area, or click below to choose a local file.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Choose File
        </Button>
      </EmptyContent>
    </Empty>
  );
}`,
  withInput: `import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@kura-kit/ui/empty";
import { Input } from "@kura-kit/ui/input";

export function EmptyWithInput() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          Try a different keyword or enter a new search query.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex w-full max-w-xs items-center gap-2">
          <Input placeholder="Enter keywords..." />
          <Button>Search</Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}`,
  notFound: `import Link from "next/link";
import { Button } from "@kura-kit/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@kura-kit/ui/empty";

export function EmptyNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>404 - Page Not Found</EmptyTitle>
        <EmptyDescription>
          The page you are looking for does not exist or has been moved. Check the URL or return home.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button render={<Link href="/" />} nativeButton={false}>
            Back to Home
          </Button>
          <Button variant="outline" render={<Link href="/usage" />} nativeButton={false}>
            View Docs
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}`,
} as const;
