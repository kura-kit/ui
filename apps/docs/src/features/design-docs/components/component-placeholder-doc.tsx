import { DocPageLayout } from "@/features/design-docs/components/doc-page-layout";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@kura-kit/ui/empty";

export interface ComponentPlaceholderDocProps {
  title: string;
  pathname: string;
  description?: string;
}

export function ComponentPlaceholderDoc({
  title,
  pathname,
  description = "Placeholder for an upcoming component.",
}: ComponentPlaceholderDocProps) {
  return (
    <DocPageLayout
      group="Components"
      title={title}
      description={description}
      pathname={pathname}
      toc={[]}
    >
      <Empty
        aria-label={`${title} documentation placeholder`}
        className="surface-raised min-h-64 border-solid"
      >
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <span
              className="icon-[material-symbols--construction-rounded] size-5 text-subtle-foreground"
              aria-hidden="true"
            />
          </EmptyMedia>
          <EmptyTitle>{title} is not implemented yet</EmptyTitle>
          <EmptyDescription>
            This component is being migrated to the Base UI primitive architecture.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </DocPageLayout>
  );
}
