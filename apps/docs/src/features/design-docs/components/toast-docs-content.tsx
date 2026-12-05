"use client";

import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  TOAST_API_ROWS,
  TOASTER_API_ROWS,
} from "@/features/design-docs/data/toast-api";
import { TOAST_EXAMPLES } from "@/features/design-docs/data/toast-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
import { ToastCard, toast } from "@kura-kit/ui/toast";

const DEMO_PROMISE_ID = "demo-promise-toast";
let demoPromiseTimer: number | undefined;

function triggerDemoPromise(shouldFail: boolean) {
  if (demoPromiseTimer !== undefined) {
    window.clearTimeout(demoPromiseTimer);
  }
  const task = new Promise<void>((resolve, reject) => {
    demoPromiseTimer = window.setTimeout(() => {
      demoPromiseTimer = undefined;
      if (shouldFail) {
        reject(new Error("failed"));
      } else {
        resolve();
      }
    }, 1200);
  });

  void toast
    .promise(
      task,
      {
        loading: "Submitting request...",
        success: {
          title: "Submitted",
          description: "All changes have been synced.",
        },
        error: {
          title: "Submission failed",
          description: "Service temporarily unavailable. Please try again later.",
        },
      },
      { id: DEMO_PROMISE_ID },
    )
    .catch(() => {
      // Demo failure branch is already handled by the toast notification
    });
}

export function ToastDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={TOAST_EXAMPLES.hero}>
        <Button
          variant="outline"
          onClick={() =>
            toast.success("Changes saved", {
              description: "The latest configuration has been synced to your session.",
            })
          }
        >
          Show Toast
        </Button>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs dependencies="tailwind-merge" sources={sources} />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/toast">
        <div className="flex flex-col gap-4">
          <CodeBlock code={TOAST_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={TOAST_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="specimens"
            title="RimGlass Variants"
            level={3}
            description="Built on `rimglass` and `rimglass-rim` on the outer shell, semantic variants enable `rimglass-tint-*` same-hue refraction highlights while inner action buttons follow the single-layer glass rule."
          >
            <PreviewStage code={TOAST_EXAMPLES.specimens}>
              <div className="flex w-full max-w-sm flex-col gap-3">
                <ToastCard title="Settings saved" dismissible onDismiss={() => {}} />
                <ToastCard variant="success" title="Operation completed" />
                <ToastCard variant="warning" title="Network connection unstable" />
                <ToastCard
                  variant="danger"
                  title="Request failed"
                  action={{ label: "Retry", onClick: () => {} }}
                />
                <ToastCard variant="info" title="Configuration updated" />
                <ToastCard variant="loading" title="Processing request" />
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="variants"
            title="Semantic Variants & Stacking Queue"
            level={3}
            description="The viewport stacks up to 3 toasts at once in LIFO order (only the frontmost toast counts down, revealing older notifications beneath as each dismisses); hovering expands the stack and pauses timers."
          >
            <PreviewStage code={TOAST_EXAMPLES.variants}>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={() => toast("Settings saved")}>
                  Default
                </Button>
                <Button variant="outline" onClick={() => toast.success("Operation completed")}>
                  Success
                </Button>
                <Button variant="outline" onClick={() => toast.warning("Network connection unstable")}>
                  Warning
                </Button>
                <Button variant="outline" onClick={() => toast.danger("Request failed")}>
                  Danger
                </Button>
                <Button variant="outline" onClick={() => toast.info("Configuration updated")}>
                  Info
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    toast("First notification");
                    toast.info("Second notification");
                    toast.warning("Third notification");
                    toast.success("Fourth notification");
                  }}
                >
                  Trigger 4 in a Row
                </Button>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="action"
            title="Description & Undo Action"
            level={3}
            description="Provide context via `description`, and receive the current toast `id` in the `action` callback for in-place state morphing."
          >
            <PreviewStage code={TOAST_EXAMPLES.action}>
              <Button
                variant="outline"
                onClick={() =>
                  toast.danger("Project archived", {
                    description: "Related records will be automatically purged in 30 days.",
                    action: {
                      label: "Undo",
                      onClick: (id) => toast.success("Project restored", { id }),
                    },
                  })
                }
              >
                Trigger Action Toast
              </Button>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="promise"
            title="Async Promise Transitions"
            level={3}
            description="`toast.promise()` stays visible in the `loading` state while an async task runs, then smoothly morphs in place into a success or error toast upon completion."
          >
            <PreviewStage code={TOAST_EXAMPLES.promise}>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={() => triggerDemoPromise(false)}>
                  Simulate Async Success
                </Button>
                <Button variant="outline" onClick={() => triggerDemoPromise(true)}>
                  Simulate Async Failure
                </Button>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection id="api" title="API Reference">
        <div className="flex flex-col gap-6">
          <ApiTable
            title="ToastOptions"
            description="Shared options structure used by imperative calls like `toast()` / `toast.success()` and `<ToastCard />`."
            rows={TOAST_API_ROWS}
          />
          <ApiTable
            title="Toaster"
            description="Global toast viewport container mounted in the root layout."
            rows={TOASTER_API_ROWS}
          />
        </div>
      </DocSection>
    </>
  );
}
