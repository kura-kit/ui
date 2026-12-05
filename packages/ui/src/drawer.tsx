"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { createContext, useContext, type ComponentPropsWithRef } from "react";
import { cn } from "./cn";

export type DrawerDirection = "bottom" | "top" | "left" | "right";

type SwipeDirection = NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;

const DIRECTION_TO_SWIPE: Record<DrawerDirection, SwipeDirection> = {
  bottom: "down",
  top: "up",
  left: "left",
  right: "right",
};

const SWIPE_TO_DIRECTION: Record<SwipeDirection, DrawerDirection> = {
  down: "bottom",
  up: "top",
  left: "left",
  right: "right",
};

const DrawerDirectionContext = createContext<DrawerDirection>("bottom");

export interface DrawerProps<Payload = unknown>
  extends DrawerPrimitive.Root.Props<Payload> {
  /** Edge from which the drawer opens; automatically mapped to Base UI's `swipeDirection` for swipe-to-dismiss */
  direction?: DrawerDirection;
}

export function Drawer<Payload = unknown>({
  direction,
  swipeDirection,
  ...props
}: DrawerProps<Payload>) {
  const resolvedDirection: DrawerDirection =
    direction ??
    (swipeDirection ? SWIPE_TO_DIRECTION[swipeDirection] : "bottom");
  const resolvedSwipeDirection: SwipeDirection =
    swipeDirection ?? DIRECTION_TO_SWIPE[resolvedDirection];

  return (
    <DrawerDirectionContext value={resolvedDirection}>
      <DrawerPrimitive.Root
        swipeDirection={resolvedSwipeDirection}
        {...props}
      />
    </DrawerDirectionContext>
  );
}

export const DrawerPortal = DrawerPrimitive.Portal;

export interface DrawerTriggerProps<Payload = unknown>
  extends Omit<DrawerPrimitive.Trigger.Props<Payload>, "className"> {
  className?: string;
}

export function DrawerTrigger<Payload = unknown>({
  className,
  ...props
}: DrawerTriggerProps<Payload>) {
  return (
    <DrawerPrimitive.Trigger
      data-slot="drawer-trigger"
      className={cn(className)}
      {...props}
    />
  );
}

export interface DrawerCloseProps
  extends Omit<DrawerPrimitive.Close.Props, "className"> {
  className?: string;
}

export function DrawerClose({ className, ...props }: DrawerCloseProps) {
  return (
    <DrawerPrimitive.Close
      data-slot="drawer-close"
      className={cn(className)}
      {...props}
    />
  );
}

export interface DrawerOverlayProps
  extends Omit<DrawerPrimitive.Backdrop.Props, "className"> {
  className?: string;
}

export function DrawerOverlay({ className, ...props }: DrawerOverlayProps) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn("fixed inset-0 z-50 bg-scrim", className)}
      {...props}
    />
  );
}

const VIEWPORT_DIRECTION_CLASSES: Record<DrawerDirection, string> = {
  bottom:
    "items-end justify-center p-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] sm:p-3",
  top: "items-start justify-center p-2 pt-[max(0.5rem,env(safe-area-inset-top,0px))] sm:p-3",
  right: "items-stretch justify-end p-2 sm:p-3",
  left: "items-stretch justify-start p-2 sm:p-3",
};

const POPUP_DIRECTION_CLASSES: Record<DrawerDirection, string> = {
  bottom: "w-full max-w-2xl max-h-[85dvh]",
  top: "w-full max-w-2xl max-h-[85dvh]",
  right: "h-full w-full max-w-sm sm:max-w-md",
  left: "h-full w-full max-w-sm sm:max-w-md",
};

export interface DrawerContentProps
  extends Omit<DrawerPrimitive.Popup.Props, "className"> {
  /** Whether to display a drag handle bar on bottom/top drawers; enabled by default for `bottom` and `top` */
  showHandle?: boolean;
  /** Whether to display the built-in close icon button in the top-right corner */
  showCloseButton?: boolean;
  closeLabel?: string;
  overlayClassName?: string;
  className?: string;
}

export function DrawerContent({
  showHandle,
  showCloseButton = false,
  closeLabel = "Close drawer",
  overlayClassName,
  className,
  children,
  ...props
}: DrawerContentProps) {
  const direction = useContext(DrawerDirectionContext);
  const isVertical = direction === "bottom" || direction === "top";
  const renderHandle = showHandle ?? isVertical;

  return (
    <DrawerPortal>
      <DrawerOverlay className={overlayClassName} />
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        data-direction={direction}
        className={cn(
          "fixed inset-0 z-50 flex outline-none",
          VIEWPORT_DIRECTION_CLASSES[direction],
        )}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          data-direction={direction}
          className={cn(
            "surface-modal rimglass-rim relative flex flex-col overflow-hidden rounded-[var(--radius-panel)] text-foreground outline-none",
            POPUP_DIRECTION_CLASSES[direction],
            className,
          )}
          {...props}
        >
          {renderHandle && direction === "bottom" ? (
            <div
              aria-hidden="true"
              data-slot="drawer-handle"
              className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-foreground/20"
            />
          ) : null}

          {showCloseButton ? (
            <DrawerPrimitive.Close
              aria-label={closeLabel}
              data-slot="drawer-close-button"
              className="rimglass-interactive absolute top-3.5 right-3.5 z-10 inline-flex size-8 items-center justify-center rounded-[var(--radius-control)] text-muted-foreground hover:bg-surface-muted/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent-text"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                className="size-4"
              >
                <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
              </svg>
            </DrawerPrimitive.Close>
          ) : null}

          <DrawerPrimitive.Content
            data-slot="drawer-inner"
            className="flex min-h-0 flex-1 flex-col"
          >
            {children}
          </DrawerPrimitive.Content>

          {renderHandle && direction === "top" ? (
            <div
              aria-hidden="true"
              data-slot="drawer-handle"
              className="mx-auto mb-2.5 h-1.5 w-11 shrink-0 rounded-full bg-foreground/20"
            />
          ) : null}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  );
}

export type DrawerHeaderProps = ComponentPropsWithRef<"div">;

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex shrink-0 flex-col gap-1.5 px-5 pt-4 pb-3", className)}
      {...props}
    />
  );
}

export type DrawerFooterProps = ComponentPropsWithRef<"div">;

export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "mt-auto flex shrink-0 flex-col-reverse gap-2 px-5 pt-3 pb-5 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export interface DrawerTitleProps
  extends Omit<DrawerPrimitive.Title.Props, "className"> {
  className?: string;
}

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "text-base leading-6 font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface DrawerDescriptionProps
  extends Omit<DrawerPrimitive.Description.Props, "className"> {
  className?: string;
}

export function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}
