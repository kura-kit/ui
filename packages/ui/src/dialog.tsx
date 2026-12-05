"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { ComponentPropsWithRef } from "react";
import { Button } from "./button";
import { cn } from "./cn";

export const Dialog = DialogPrimitive.Root;

export const DialogPortal = DialogPrimitive.Portal;

export interface DialogTriggerProps<Payload = unknown>
  extends Omit<DialogPrimitive.Trigger.Props<Payload>, "className"> {
  className?: string;
}

export function DialogTrigger<Payload = unknown>({
  className,
  ...props
}: DialogTriggerProps<Payload>) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      className={cn(className)}
      {...props}
    />
  );
}

export interface DialogCloseProps
  extends Omit<DialogPrimitive.Close.Props, "className"> {
  className?: string;
}

export function DialogClose({ className, ...props }: DialogCloseProps) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      className={cn(className)}
      {...props}
    />
  );
}

export interface DialogOverlayProps
  extends Omit<DialogPrimitive.Backdrop.Props, "className"> {
  className?: string;
}

export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn("fixed inset-0 z-50 bg-scrim", className)}
      {...props}
    />
  );
}

export interface DialogContentProps
  extends Omit<DialogPrimitive.Popup.Props, "className"> {
  /** Whether to show the default close icon button in the top-right corner */
  showCloseButton?: boolean;
  closeLabel?: string;
  overlayClassName?: string;
  className?: string;
}

export function DialogContent({
  showCloseButton = true,
  closeLabel = "Close dialog",
  overlayClassName,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Viewport
        data-slot="dialog-viewport"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none sm:p-6"
      >
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className={cn(
            "surface-modal rimglass-rim relative flex max-h-[85dvh] w-full max-w-lg flex-col gap-4 overflow-hidden rounded-[var(--radius-panel)] p-6 text-foreground outline-none",
            className,
          )}
          {...props}
        >
          {showCloseButton ? (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              data-slot="dialog-close-button"
              className="rimglass-interactive absolute top-4 right-4 z-10 inline-flex size-8 items-center justify-center rounded-[var(--radius-control)] text-muted-foreground hover:bg-surface-muted/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent-text"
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
            </DialogPrimitive.Close>
          ) : null}
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPortal>
  );
}

export type DialogHeaderProps = ComponentPropsWithRef<"div">;

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex shrink-0 flex-col gap-1.5 pr-8 text-left", className)}
      {...props}
    />
  );
}

export interface DialogFooterProps extends ComponentPropsWithRef<"div"> {
  /** Whether to automatically include a default close button on the left side of the footer */
  showCloseButton?: boolean;
  closeLabel?: string;
}

export function DialogFooter({
  showCloseButton = false,
  closeLabel = "Close",
  className,
  children,
  ...props
}: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    >
      {showCloseButton ? (
        <DialogClose render={<Button variant="outline" />}>
          {closeLabel}
        </DialogClose>
      ) : null}
      {children}
    </div>
  );
}

export interface DialogTitleProps
  extends Omit<DialogPrimitive.Title.Props, "className"> {
  className?: string;
}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "text-base leading-6 font-semibold tracking-tight text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface DialogDescriptionProps
  extends Omit<DialogPrimitive.Description.Props, "className"> {
  className?: string;
}

export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}
