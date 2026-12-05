import { isValidElement, type ReactNode } from "react";
import type { ToastAction, ToastVariant } from "./toast";

export interface ToastOptions {
  id?: string;
  variant?: ToastVariant;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ToastAction;
  duration?: number;
  dismissible?: boolean;
}

export type ToastExitMode = "down" | "back";

export interface ToastRecord {
  id: string;
  variant: ToastVariant;
  title: ReactNode;
  description?: ReactNode;
  prevVariant?: ToastVariant;
  prevTitle?: ReactNode;
  prevDescription?: ReactNode;
  icon?: ReactNode;
  action?: ToastAction;
  duration: number;
  dismissible: boolean;
  closing: boolean;
  exitMode: ToastExitMode;
  revision: number;
  createdAt: number;
}

export type ToastPromiseState =
  | ReactNode
  | { title: ReactNode; description?: ReactNode };

export interface ToastPromiseMessages<T> {
  loading: ToastPromiseState;
  success: ToastPromiseState | ((value: T) => ToastPromiseState);
  error: ToastPromiseState | ((reason: unknown) => ToastPromiseState);
  description?: ReactNode;
}

const DEFAULT_DURATION_MS = 3800;
/** Maximum number of simultaneously visible stacked toast layers in the viewport */
export const MAX_VISIBLE_TOASTS = 3;
const MAX_QUEUED_TOASTS = 20;

let nextToastSeq = 1;
let currentToasts: readonly ToastRecord[] = [];
const listeners = new Set<() => void>();

function emit(next: readonly ToastRecord[]) {
  currentToasts = next;
  for (const listener of listeners) {
    listener();
  }
}

function createToastId(): string {
  nextToastSeq += 1;
  return `toast-${nextToastSeq}`;
}

function resolvePromiseState(
  state: ToastPromiseState,
  fallbackDescription?: ReactNode,
): { title: ReactNode; description?: ReactNode } {
  if (
    typeof state === "object" &&
    state !== null &&
    !isValidElement(state) &&
    "title" in state
  ) {
    return {
      title: state.title,
      description: state.description ?? fallbackDescription,
    };
  }
  return { title: state, description: fallbackDescription };
}

function add(title: ReactNode, options: ToastOptions = {}): string {
  const id = options.id ?? createToastId();
  const variant = options.variant ?? "default";
  const duration =
    options.duration ??
    (variant === "loading" ? Number.POSITIVE_INFINITY : DEFAULT_DURATION_MS);
  const dismissible = options.dismissible ?? variant !== "loading";

  const record: ToastRecord = {
    id,
    variant,
    title,
    description: options.description,
    icon: options.icon,
    action: options.action,
    duration,
    dismissible,
    closing: false,
    exitMode: "down",
    revision: 0,
    createdAt: Date.now(),
  };

  const existing = currentToasts.findIndex((item) => item.id === id);
  if (existing >= 0) {
    const next = [...currentToasts];
    const prev = next[existing];
    next[existing] = {
      ...record,
      prevVariant: prev?.variant,
      prevTitle: prev?.title,
      prevDescription: prev?.description,
      revision: (prev?.revision ?? 0) + 1,
    };
    emit(next);
  } else {
    emit([...currentToasts, record].slice(-MAX_QUEUED_TOASTS));
  }

  return id;
}

function update(
  id: string,
  patch: Partial<Omit<ToastRecord, "id" | "createdAt" | "revision" | "exitMode">>,
) {
  emit(
    currentToasts.map((item) =>
      item.id === id
        ? {
            ...item,
            ...patch,
            prevVariant: item.variant,
            prevTitle: item.title,
            prevDescription: item.description,
            closing: patch.closing ?? false,
            revision: item.revision + 1,
          }
        : item,
    ),
  );
}

function dismiss(id?: string, exitMode: ToastExitMode = "down") {
  emit(
    currentToasts.map((item) =>
      id === undefined || item.id === id
        ? { ...item, closing: true, exitMode }
        : item,
    ),
  );
}

function remove(id: string) {
  emit(currentToasts.filter((item) => item.id !== id));
}

function clear() {
  emit([]);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const toastStore = {
  getState: () => ({
    toasts: currentToasts,
    add,
    update,
    dismiss,
    remove,
    clear,
  }),
  subscribe,
};

function showToast(title: ReactNode, options?: ToastOptions): string {
  return add(title, options);
}

export const toast = Object.assign(showToast, {
  success: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
    showToast(title, { ...options, variant: "success" }),
  warning: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
    showToast(title, { ...options, variant: "warning" }),
  danger: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
    showToast(title, { ...options, variant: "danger" }),
  info: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
    showToast(title, { ...options, variant: "info" }),
  loading: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
    showToast(title, { ...options, variant: "loading" }),
  dismiss: (id?: string) => dismiss(id),
  promise: <T,>(
    promise: Promise<T>,
    messages: ToastPromiseMessages<T>,
    options?: Pick<ToastOptions, "id">,
  ): Promise<T> => {
    const loadingState = resolvePromiseState(messages.loading, messages.description);
    const id = showToast(loadingState.title, {
      id: options?.id,
      variant: "loading",
      description: loadingState.description,
    });

    promise.then(
      (value) => {
        const raw =
          typeof messages.success === "function"
            ? messages.success(value)
            : messages.success;
        const next = resolvePromiseState(raw, messages.description);
        update(id, {
          variant: "success",
          title: next.title,
          description: next.description,
          duration: DEFAULT_DURATION_MS,
          dismissible: true,
        });
      },
      (reason: unknown) => {
        const raw =
          typeof messages.error === "function"
            ? messages.error(reason)
            : messages.error;
        const next = resolvePromiseState(raw, messages.description);
        update(id, {
          variant: "danger",
          title: next.title,
          description: next.description,
          duration: DEFAULT_DURATION_MS,
          dismissible: true,
        });
      },
    );

    return promise;
  },
});
