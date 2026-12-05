export const TOAST_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";
import { toast } from "@kura-kit/ui/toast";

export function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Changes saved", {
          description: "Your latest settings have been synced to this session.",
        })
      }
    >
      Show Toast
    </Button>
  );
}`,
  importCode: `import { Toaster, toast } from "@kura-kit/ui/toast";`,
  usageCode: `// 1. Mount <Toaster /> once in your root layout
<Toaster />

// 2. Trigger a toast from any event handler
toast.success("Changes saved");`,
  specimens: `import { ToastCard } from "@kura-kit/ui/toast";

export function ToastSpecimens() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ToastCard title="Settings saved" dismissible onDismiss={() => {}} />
      <ToastCard variant="success" title="Operation complete" />
      <ToastCard variant="warning" title="Unstable network connection" />
      <ToastCard
        variant="danger"
        title="Request failed"
        action={{ label: "Retry", onClick: () => {} }}
      />
      <ToastCard variant="info" title="Configuration updated" />
      <ToastCard variant="loading" title="Processing request" />
    </div>
  );
}`,
  variants: `import { Button } from "@kura-kit/ui/button";
import { toast } from "@kura-kit/ui/toast";

export function ToastTypes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" onClick={() => toast("Settings saved")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Operation complete")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Unstable network connection")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.danger("Request failed")}>
        Danger
      </Button>
      <Button variant="outline" onClick={() => toast.info("Configuration updated")}>
        Info
      </Button>
    </div>
  );
}`,
  action: `import { Button } from "@kura-kit/ui/button";
import { toast } from "@kura-kit/ui/toast";

export function ToastWithAction() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.danger("Project archived", {
          description: "Related records will be permanently removed after 30 days.",
          action: {
            label: "Undo",
            onClick: (id) => toast.success("Project restored", { id }),
          },
        })
      }
    >
      Trigger Toast with Action
    </Button>
  );
}`,
  promise: `import { Button } from "@kura-kit/ui/button";
import { toast } from "@kura-kit/ui/toast";

export function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const task = new Promise<void>((resolve) => setTimeout(resolve, 1200));
        void toast.promise(task, {
          loading: "Submitting request",
          success: {
            title: "Submitted",
            description: "All changes have been synced.",
          },
          error: "Submission failed. Please try again later.",
        });
      }}
    >
      Run Async Task
    </Button>
  );
}`,
} as const;
