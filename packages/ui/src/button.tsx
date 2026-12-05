import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "./cn";
import { Spinner } from "./spinner";

export type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "link"
  | "glass";

export type ButtonSize =
  | "default"
  | "xs"
  | "sm"
  | "lg"
  | "icon"
  | "icon-xs"
  | "icon-sm"
  | "icon-lg";

export interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export interface ButtonProps
  extends Omit<ButtonPrimitive.Props, "className">,
    ButtonVariantOptions {
  loading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default: "bg-accent text-on-accent solid-raised-accent hover:brightness-108",
  secondary:
    "bg-surface-muted text-foreground soft-raised-surface-muted hover:opacity-88",
  outline:
    "surface-raised text-foreground hover:border-outline-border-hover hover:bg-surface-muted/45",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-surface-muted/70 hover:text-foreground",
  destructive:
    "bg-danger text-on-danger solid-raised-danger hover:brightness-108",
  link: "bg-transparent text-accent-text underline-offset-4 hover:underline active:scale-100",
  // Only for standalone top-level floating controls; do not use inside rimglass containers
  glass: "rimglass rimglass-rim hover:bg-glass-hover",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-7 px-2.5 text-xs gap-1.5 has-data-[icon=inline-start]:pl-2 has-data-[icon=inline-end]:pr-2",
  sm: "h-8 px-3 text-xs gap-1.5 has-data-[icon=inline-start]:pl-2.5 has-data-[icon=inline-end]:pr-2.5",
  default:
    "h-9 px-3.5 text-sm gap-2 has-data-[icon=inline-start]:pl-2.5 has-data-[icon=inline-end]:pr-2.5",
  lg: "h-11 px-5 text-sm gap-2 has-data-[icon=inline-start]:pl-4 has-data-[icon=inline-end]:pr-4",
  "icon-xs": "size-7",
  "icon-sm": "size-8",
  icon: "size-9",
  "icon-lg": "size-11",
};

const BASE_CLASSES =
  "rimglass-interactive btn-radius inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_[data-icon]]:pointer-events-none [&_[data-icon]]:shrink-0 disabled:pointer-events-none disabled:opacity-50 data-disabled:opacity-50 aria-disabled:cursor-not-allowed";

function isIconButtonSize(size: ButtonSize): boolean {
  return (
    size === "icon-xs" ||
    size === "icon-sm" ||
    size === "icon" ||
    size === "icon-lg"
  );
}

/** Shared visual class names for Button and <Link>/<a>; also supports polymorphic rendering via `<Button render={<Link />} nativeButton={false} />` */
export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: ButtonVariantOptions = {}): string {
  const glassInk =
    variant === "glass"
      ? isIconButtonSize(size)
        ? "text-muted-foreground hover:text-foreground"
        : "text-foreground"
      : undefined;

  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    glassInk,
    SIZE_CLASSES[size],
    className,
  );
}

export function Button({
  variant = "default",
  size = "default",
  disabled = false,
  loading = false,
  focusableWhenDisabled = false,
  nativeButton = true,
  type,
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const keepFocusable = focusableWhenDisabled || loading;
  const isIconSize = isIconButtonSize(size);

  const spinner = loading ? <Spinner size="xs" aria-hidden="true" /> : null;

  return (
    <ButtonPrimitive
      data-slot="button"
      data-focusable=""
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      focusableWhenDisabled={keepFocusable}
      nativeButton={nativeButton}
      type={nativeButton ? (type ?? "button") : type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {spinner}
      {loading && isIconSize ? null : children}
    </ButtonPrimitive>
  );
}
