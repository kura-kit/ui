import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  MAX_VISIBLE_TOASTS,
  ToastCard,
  toast,
  toastStore,
  type ToastVariant,
} from "../src/toast";

describe("ToastCard", () => {
  const variants: ToastVariant[] = [
    "default",
    "success",
    "warning",
    "danger",
    "info",
    "loading",
  ];

  it("applies RimGlass to every variant and color-matched tint classes to semantic variants", () => {
    for (const variant of variants) {
      const html = renderToStaticMarkup(
        createElement(ToastCard, { variant, title: "Notice" }),
      );
      expect(html).toContain('data-slot="toast"');
      expect(html).toContain("rimglass");
      expect(html).toContain("rimglass-rim");

      if (variant === "default" || variant === "loading") {
        expect(html).not.toContain("rimglass-tint-");
      } else {
        expect(html).toContain(`rimglass-tint-${variant}`);
      }
    }
  });

  it("uses assertive alert role for danger/warning and polite status role otherwise", () => {
    const dangerHtml = renderToStaticMarkup(
      createElement(ToastCard, { variant: "danger", title: "Failed" }),
    );
    expect(dangerHtml).toContain('role="alert"');
    expect(dangerHtml).toContain('aria-live="assertive"');

    const successHtml = renderToStaticMarkup(
      createElement(ToastCard, { variant: "success", title: "Done" }),
    );
    expect(successHtml).toContain('role="status"');
    expect(successHtml).toContain('aria-live="polite"');
  });

  it("renders inline action and dismiss buttons without nested rimglass", () => {
    const html = renderToStaticMarkup(
      createElement(ToastCard, {
        variant: "danger",
        title: "Connection lost",
        description: "Please check your network",
        action: { label: "Retry", onClick: vi.fn() },
        dismissible: true,
        onDismiss: vi.fn(),
      }),
    );
    expect(html).toContain("Connection lost");
    expect(html).toContain("Please check your network");
    expect(html).toContain(">Retry</button>");
    expect(html).toContain('aria-label="Dismiss notification"');
    expect(html.match(/rimglass-rim/g)?.length).toBe(1);
  });
});

describe("toast store", () => {
  afterEach(() => {
    toastStore.getState().clear();
  });

  it("retains overflow toasts in queue while keeping max visible stack at 3", () => {
    expect(MAX_VISIBLE_TOASTS).toBe(3);

    toast("One");
    toast.success("Two");
    toast.warning("Three");
    toast.danger("Four");
    toast.info("Five");

    const { toasts } = toastStore.getState();
    expect(toasts).toHaveLength(5);
    const visibleNewestFirst = toasts.filter((item) => !item.closing).reverse();
    expect(visibleNewestFirst.slice(0, MAX_VISIBLE_TOASTS).map((item) => item.title)).toEqual([
      "Five",
      "Four",
      "Three",
    ]);
    expect(visibleNewestFirst[MAX_VISIBLE_TOASTS]?.title).toBe("Two");

    const frontId = visibleNewestFirst[0]?.id;
    toast.dismiss(frontId);
    const nextVisible = toastStore
      .getState()
      .toasts.filter((item) => !item.closing)
      .reverse()
      .slice(0, MAX_VISIBLE_TOASTS);
    expect(nextVisible.map((item) => item.title)).toEqual(["Four", "Three", "Two"]);
  });

  it("keeps loading toasts persistent until dismissed or updated", () => {
    const id = toast.loading("Parsing");
    const item = toastStore.getState().toasts[0];
    expect(item?.id).toBe(id);
    expect(item?.duration).toBe(Number.POSITIVE_INFINITY);
    expect(item?.dismissible).toBe(false);

    toast.dismiss(id);
    expect(toastStore.getState().toasts[0]?.closing).toBe(true);
    expect(toastStore.getState().toasts[0]?.exitMode).toBe("down");

    toastStore.getState().dismiss(id, "back");
    expect(toastStore.getState().toasts[0]?.exitMode).toBe("back");

    toastStore.getState().remove(id);
    expect(toastStore.getState().toasts).toHaveLength(0);
  });

  it("transitions toast.promise in place on resolve and reject", async () => {
    const resolved = toast.promise(Promise.resolve("ok"), {
      loading: "Syncing",
      success: (v) => ({ title: `Done:${v}`, description: "Details updated" }),
      error: "Failed",
    });
    expect(toastStore.getState().toasts[0]?.variant).toBe("loading");
    expect(toastStore.getState().toasts[0]?.revision).toBe(0);
    await resolved;
    await Promise.resolve();
    expect(toastStore.getState().toasts[0]?.variant).toBe("success");
    expect(toastStore.getState().toasts[0]?.title).toBe("Done:ok");
    expect(toastStore.getState().toasts[0]?.description).toBe("Details updated");
    expect(toastStore.getState().toasts[0]?.prevTitle).toBe("Syncing");
    expect(toastStore.getState().toasts[0]?.revision).toBe(1);

    toastStore.getState().clear();

    const rejected = toast.promise(Promise.reject(new Error("boom")), {
      loading: "Requesting",
      success: "Succeeded",
      error: "Request failed",
    });
    await expect(rejected).rejects.toThrow("boom");
    await Promise.resolve();
    expect(toastStore.getState().toasts[0]?.variant).toBe("danger");
    expect(toastStore.getState().toasts[0]?.title).toBe("Request failed");
    expect(toastStore.getState().toasts[0]?.prevTitle).toBe("Requesting");
    expect(toastStore.getState().toasts[0]?.revision).toBe(1);
  });

  it("updates an existing toast in place when reusing its id", () => {
    const id = toast.danger("Item removed", {
      description: "Associated history will be cleared.",
      action: { label: "Undo", onClick: vi.fn() },
    });
    toast.success("Item restored", { id });

    const { toasts } = toastStore.getState();
    expect(toasts).toHaveLength(1);
    expect(toasts[0]?.variant).toBe("success");
    expect(toasts[0]?.title).toBe("Item restored");
    expect(toasts[0]?.description).toBeUndefined();
    expect(toasts[0]?.action).toBeUndefined();
    expect(toasts[0]?.prevTitle).toBe("Item removed");
    expect(toasts[0]?.prevDescription).toBe("Associated history will be cleared.");
    expect(toasts[0]?.revision).toBe(1);
  });
});
