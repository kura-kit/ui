import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "./cn";
import { Label, type LabelProps } from "./label";

export type FieldLegendVariant = "legend" | "label";

export type FieldOrientation = "vertical" | "horizontal" | "responsive";

export interface FieldVariantOptions {
  orientation?: FieldOrientation;
  className?: string;
}

const FIELD_ORIENTATION_CLASSES: Record<FieldOrientation, string> = {
  vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
  horizontal:
    "flex-row items-center *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px has-data-[slot=field-description]:items-start has-data-[slot=field-description]:[&>[role=checkbox],[role=radio]]:mt-px",
  responsive:
    "flex-col *:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px @md/field-group:has-data-[slot=field-description]:items-start @md/field-group:has-data-[slot=field-description]:[&>[role=checkbox],[role=radio]]:mt-px",
};

const FIELD_BASE_CLASSES =
  "group group/field flex w-full gap-2.5 text-foreground data-[invalid=true]:text-danger-text";

export function fieldVariants({
  orientation = "vertical",
  className,
}: FieldVariantOptions = {}): string {
  return cn(
    FIELD_BASE_CLASSES,
    FIELD_ORIENTATION_CLASSES[orientation],
    className,
  );
}

export type FieldSetProps = ComponentPropsWithRef<"fieldset">;

export function FieldSet({ className, ...props }: FieldSetProps) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

export interface FieldLegendProps extends ComponentPropsWithRef<"legend"> {
  variant?: FieldLegendVariant;
}

export function FieldLegend({
  variant = "legend",
  className,
  ...props
}: FieldLegendProps) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 font-medium text-foreground data-[variant=label]:text-sm data-[variant=legend]:text-base",
        className,
      )}
      {...props}
    />
  );
}

export type FieldGroupProps = ComponentPropsWithRef<"div">;

export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-6 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

function isTruthyDataFlag(value: unknown): boolean {
  return value !== undefined && value !== false && value !== "false";
}

export interface FieldProps
  extends ComponentPropsWithRef<"div">,
    Omit<FieldVariantOptions, "className"> {
  /** Marks the validation error state, outputting data-invalid="true" and styling the label and error message */
  invalid?: boolean;
  /** Marks the entire group as disabled, outputting data-disabled="true" and dimming child Labels and titles */
  disabled?: boolean;
  "data-invalid"?: boolean | "" | "true" | "false";
  "data-disabled"?: boolean | "" | "true" | "false";
}

export function Field({
  orientation = "vertical",
  invalid = false,
  disabled = false,
  className,
  "data-invalid": dataInvalid,
  "data-disabled": dataDisabled,
  ...props
}: FieldProps) {
  const isInvalid = invalid || isTruthyDataFlag(dataInvalid);
  const isDisabled = disabled || isTruthyDataFlag(dataDisabled);

  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={isInvalid ? "true" : undefined}
      data-disabled={isDisabled ? "true" : undefined}
      className={fieldVariants({ orientation, className })}
      {...props}
    />
  );
}

export type FieldContentProps = ComponentPropsWithRef<"div">;

export function FieldContent({ className, ...props }: FieldContentProps) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex min-w-0 flex-1 flex-col gap-1 leading-snug",
        className,
      )}
      {...props}
    />
  );
}

export type FieldLabelProps = LabelProps;

export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-1.5 leading-5",
        "group-data-[disabled=true]/field:pointer-events-none group-data-[disabled=true]/field:opacity-50",
        "group-data-[invalid=true]/field:text-danger-text",
        "has-data-[slot=field-description]:cursor-pointer has-data-[slot=field-description]:flex-col has-data-[slot=field-description]:items-start has-data-[slot=field-description]:gap-1",
        "has-data-[slot=field]:surface-raised has-data-[slot=field]:w-full has-data-[slot=field]:cursor-pointer has-data-[slot=field]:flex-col has-data-[slot=field]:items-stretch has-data-[slot=field]:gap-0 has-data-[slot=field]:rounded-[var(--radius-card)] has-data-[slot=field]:transition-[border-color,background-color,box-shadow,scale] has-data-[slot=field]:duration-220 has-data-[slot=field]:ease-(--ease-spring) has-data-[slot=field]:hover:border-outline-border-hover not-has-data-[disabled=true]:has-data-[slot=field]:active:scale-[0.99] not-has-data-[disabled=true]:has-data-[slot=field]:active:duration-90 not-has-data-[disabled=true]:has-data-[slot=field]:active:ease-(--ease-press) motion-reduce:has-data-[slot=field]:duration-120 motion-reduce:has-data-[slot=field]:active:scale-100",
        "*:data-[slot=field]:p-3.5",
        "has-data-[slot=field]:has-data-checked:border-accent has-data-[slot=field]:has-data-checked:bg-accent-container/25 has-data-[slot=field]:has-data-checked:hover:border-accent",
        "has-data-[slot=field]:has-data-[state=checked]:border-accent has-data-[slot=field]:has-data-[state=checked]:bg-accent-container/25 has-data-[slot=field]:has-data-[state=checked]:hover:border-accent",
        className,
      )}
      {...props}
    />
  );
}

export type FieldTitleProps = ComponentPropsWithRef<"div">;

export function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <div
      data-slot="field-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-5 font-medium text-foreground group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export type FieldDescriptionProps = ComponentPropsWithRef<"p">;

export function FieldDescription({
  className,
  ...props
}: FieldDescriptionProps) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-[orientation=horizontal]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-accent-text",
        className,
      )}
      {...props}
    />
  );
}

export interface FieldSeparatorProps extends ComponentPropsWithRef<"div"> {
  children?: ReactNode;
}

export function FieldSeparator({
  children,
  className,
  ...props
}: FieldSeparatorProps) {
  const hasContent =
    children !== undefined && children !== null && children !== false;

  return (
    <div
      data-slot="field-separator"
      data-content={hasContent ? "true" : "false"}
      role={hasContent ? "separator" : undefined}
      aria-orientation={hasContent ? "horizontal" : undefined}
      className={cn(
        "relative -my-2 flex h-5 w-full items-center gap-3 text-sm",
        className,
      )}
      {...props}
    >
      {hasContent ? (
        <>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
          <span
            data-slot="field-separator-content"
            className="shrink-0 text-xs text-muted-foreground"
          >
            {children}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </>
      ) : (
        <SeparatorPrimitive
          orientation="horizontal"
          className="h-px w-full bg-border"
        />
      )}
    </div>
  );
}

export interface FieldErrorItem {
  message?: string;
}

export interface FieldErrorProps extends ComponentPropsWithRef<"div"> {
  errors?: ReadonlyArray<FieldErrorItem | undefined>;
}

export function FieldError({
  className,
  children,
  errors,
  ...props
}: FieldErrorProps) {
  let content: ReactNode = null;

  if (children !== undefined && children !== null && children !== false) {
    content = children;
  } else if (errors && errors.length > 0) {
    const uniqueMessages = Array.from(
      new Set(
        errors
          .map((error) => error?.message)
          .filter((message): message is string => Boolean(message)),
      ),
    );

    if (uniqueMessages.length === 1) {
      content = uniqueMessages[0];
    } else if (uniqueMessages.length > 1) {
      content = (
        <ul className="ml-4 flex list-disc flex-col gap-1">
          {uniqueMessages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      );
    }
  }

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-xs leading-normal font-normal text-danger-text", className)}
      {...props}
    >
      {content}
    </div>
  );
}
