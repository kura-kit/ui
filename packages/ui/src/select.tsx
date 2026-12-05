"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "./cn";

export type SelectTriggerSize = "sm" | "default" | "lg";

interface SelectSizeContextValue {
  size: SelectTriggerSize;
  setSize: (size: SelectTriggerSize) => void;
}

const NOOP_SET_SIZE = () => {};

const SelectSizeContext = createContext<SelectSizeContextValue>({
  size: "default",
  setSize: NOOP_SET_SIZE,
});

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = SelectPrimitive.Root.Props<Value, Multiple>;

export function Select<
  Value,
  Multiple extends boolean | undefined = false,
>(props: SelectProps<Value, Multiple>) {
  const [size, setSize] = useState<SelectTriggerSize>("default");
  const contextValue = useMemo(() => ({ size, setSize }), [size]);

  return (
    <SelectSizeContext value={contextValue}>
      <SelectPrimitive.Root {...props} />
    </SelectSizeContext>
  );
}

export interface SelectGroupProps
  extends Omit<SelectPrimitive.Group.Props, "className"> {
  className?: string;
}

export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1", className)}
      {...props}
    />
  );
}

export interface SelectValueProps
  extends Omit<SelectPrimitive.Value.Props, "className"> {
  className?: string;
}

export function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(
        "flex flex-1 items-center gap-2 truncate text-left data-placeholder:text-subtle-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface SelectTriggerProps
  extends Omit<SelectPrimitive.Trigger.Props, "className"> {
  size?: SelectTriggerSize;
  /** Marks the validation error state, outputting aria-invalid and data-invalid */
  invalid?: boolean;
  className?: string;
}

const TRIGGER_SIZE_CLASSES: Record<SelectTriggerSize, string> = {
  sm: "h-8 gap-1.5 pr-2 pl-2.5 text-xs",
  default: "h-9 gap-2 pr-2.5 pl-3 text-sm",
  lg: "h-11 gap-2.5 pr-3 pl-3.5 text-sm",
};

const ITEM_SIZE_CLASSES: Record<SelectTriggerSize, string> = {
  sm: "min-h-6 py-1 pr-7 pl-1.5 text-xs",
  default: "min-h-7 py-1 pr-8 pl-2 text-sm",
  lg: "min-h-9 py-2 pr-9 pl-2.5 text-sm",
};

const ITEM_INDICATOR_SIZE_CLASSES: Record<SelectTriggerSize, string> = {
  sm: "right-1.5",
  default: "right-2",
  lg: "right-2.5",
};

const LABEL_SIZE_CLASSES: Record<SelectTriggerSize, string> = {
  sm: "px-1.5",
  default: "px-2",
  lg: "px-2.5",
};

export function SelectTrigger({
  size = "default",
  invalid = false,
  className,
  children,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectTriggerProps) {
  const { setSize } = useContext(SelectSizeContext);

  useEffect(() => {
    setSize(size);
  }, [size, setSize]);

  const isInvalid =
    invalid ||
    (ariaInvalid !== undefined &&
      ariaInvalid !== false &&
      ariaInvalid !== "false");

  return (
    <SelectPrimitive.Trigger
      aria-invalid={isInvalid ? (ariaInvalid ?? true) : ariaInvalid}
      data-slot="select-trigger"
      data-size={size}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "surface-raised input-radius group/select-trigger peer inline-flex w-fit items-center justify-between whitespace-nowrap text-foreground outline-none select-none",
        "transition-[border-color,box-shadow,background-color] duration-160 ease-(--ease-fluid) motion-reduce:duration-120 motion-reduce:ease-out",
        "hover:border-outline-border-hover",
        "focus-visible:border-accent focus-visible:shadow-(--shadow-focus)",
        "data-popup-open:border-accent data-popup-open:shadow-(--shadow-focus)",
        "data-invalid:border-danger data-invalid:hover:border-danger data-invalid:shadow-(--shadow-danger) focus-visible:data-invalid:border-danger focus-visible:data-invalid:shadow-(--shadow-danger) data-invalid:data-popup-open:border-danger data-invalid:data-popup-open:shadow-(--shadow-danger)",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "data-readonly:bg-surface-muted/45 data-readonly:text-muted-foreground",
        TRIGGER_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        data-slot="select-icon"
        className="pointer-events-none inline-flex shrink-0 items-center justify-center text-muted-foreground transition-colors group-hover/select-trigger:text-foreground"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="size-4"
        >
          <path
            d="M5.5 6L8 3.5L10.5 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 10L8 12.5L10.5 10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export interface SelectScrollArrowProps
  extends Omit<SelectPrimitive.ScrollUpArrow.Props, "className"> {
  className?: string;
}

export function SelectScrollUpButton({
  className,
  ...props
}: SelectScrollArrowProps) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "inset-x-0 top-0 z-10 flex h-6 cursor-default items-center justify-center bg-gradient-to-b from-surface via-surface/90 to-transparent text-muted-foreground",
        className,
      )}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
        <path
          d="M4.5 9.5L8 6L11.5 9.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SelectPrimitive.ScrollUpArrow>
  );
}

export function SelectScrollDownButton({
  className,
  ...props
}: SelectScrollArrowProps) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "inset-x-0 bottom-0 z-10 flex h-6 cursor-default items-center justify-center bg-gradient-to-t from-surface via-surface/90 to-transparent text-muted-foreground",
        className,
      )}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
        <path
          d="M4.5 6.5L8 10L11.5 6.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </SelectPrimitive.ScrollDownArrow>
  );
}

export interface SelectContentProps
  extends Omit<SelectPrimitive.Popup.Props, "className">,
    Pick<
      SelectPrimitive.Positioner.Props,
      "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
    > {
  size?: SelectTriggerSize;
  className?: string;
}

export function SelectContent({
  className,
  children,
  size,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectContentProps) {
  const ctx = useContext(SelectSizeContext);
  const resolvedSize = size ?? ctx.size;
  const popupContextValue = useMemo(
    () => ({ size: resolvedSize, setSize: ctx.setSize }),
    [resolvedSize, ctx.setSize],
  );

  return (
    <SelectPrimitive.Portal>
      <SelectSizeContext value={popupContextValue}>
        <SelectPrimitive.Positioner
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          alignItemWithTrigger={alignItemWithTrigger}
          className="z-50 outline-none select-none"
        >
          <SelectPrimitive.Popup
            data-slot="select-content"
            data-size={resolvedSize}
            className={cn(
              "rimglass rimglass-rim group/select-popup relative min-w-(--anchor-width) overflow-hidden rounded-[var(--radius-card)] text-foreground outline-none",
              className,
            )}
            {...props}
          >
            <SelectScrollUpButton />
            <SelectPrimitive.List
              data-slot="select-list"
              className="max-h-[min(18rem,var(--available-height))] scroll-py-1.5 overflow-y-auto p-1 outline-none group-data-[side=none]/select-popup:max-h-full"
            >
              {children}
            </SelectPrimitive.List>
            <SelectScrollDownButton />
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectSizeContext>
    </SelectPrimitive.Portal>
  );
}

export interface SelectLabelProps
  extends Omit<SelectPrimitive.GroupLabel.Props, "className"> {
  className?: string;
}

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  const { size } = useContext(SelectSizeContext);

  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "py-1.5 text-xs font-medium text-subtle-foreground select-none",
        LABEL_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export interface SelectItemProps
  extends Omit<SelectPrimitive.Item.Props, "className"> {
  className?: string;
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  const { size } = useContext(SelectSizeContext);

  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      data-size={size}
      className={cn(
        "group/select-item relative flex w-full cursor-default items-center gap-2 rounded-[calc(var(--radius-card)-4px)] text-foreground outline-none select-none",
        "data-highlighted:bg-accent data-highlighted:text-on-accent",
        "data-disabled:pointer-events-none data-disabled:opacity-45",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:shrink-0",
        ITEM_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 items-center gap-2 truncate">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        data-slot="select-item-indicator"
        className={cn(
          "pointer-events-none absolute inline-flex size-4 items-center justify-center text-accent-text group-data-highlighted/select-item:text-on-accent",
          ITEM_INDICATOR_SIZE_CLASSES[size],
        )}
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-3.5">
          <path
            d="M3.25 8.5L6.5 11.75L12.75 4.75"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export interface SelectSeparatorProps
  extends Omit<SelectPrimitive.Separator.Props, "className"> {
  className?: string;
}

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none -mx-1 my-1 h-[var(--hairline)] bg-border",
        className,
      )}
      {...props}
    />
  );
}
