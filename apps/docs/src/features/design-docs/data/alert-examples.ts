export const ALERT_EXAMPLES = {
  hero: `import { Alert, AlertDescription, AlertTitle } from "@kura-kit/ui/alert";

export function AlertDemo() {
  return (
    <Alert className="max-w-lg">
      <span
        data-icon=""
        className="icon-[material-symbols--info-outline-rounded]"
        aria-hidden="true"
      />
      <AlertTitle>Settings synced</AlertTitle>
      <AlertDescription>
        All changes are presented on a subtly raised solid card, ideal for inline notices and status banners.
      </AlertDescription>
    </Alert>
  );
}`,
  importCode: `import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@kura-kit/ui/alert";`,
  usageCode: `<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>
    New rules take effect across the current workspace as soon as you save.
  </AlertDescription>
</Alert>`,
  variants: `import { Alert, AlertDescription, AlertTitle } from "@kura-kit/ui/alert";

export function AlertVariants() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert>
        <span data-icon="" className="icon-[material-symbols--terminal-rounded]" aria-hidden="true" />
        <AlertTitle>Default Notice</AlertTitle>
        <AlertDescription>Use for general feature notes or neutral contextual details.</AlertDescription>
      </Alert>

      <Alert variant="info">
        <span data-icon="" className="icon-[material-symbols--info-outline-rounded]" aria-hidden="true" />
        <AlertTitle>Update Available</AlertTitle>
        <AlertDescription>Version v1.2.0 is available with performance improvements and bug fixes.</AlertDescription>
      </Alert>

      <Alert variant="success">
        <span data-icon="" className="icon-[material-symbols--check-circle-outline-rounded]" aria-hidden="true" />
        <AlertTitle>Deployment Complete</AlertTitle>
        <AlertDescription>All health checks passed and the service is running normally.</AlertDescription>
      </Alert>

      <Alert variant="warning">
        <span data-icon="" className="icon-[material-symbols--warning-outline-rounded]" aria-hidden="true" />
        <AlertTitle>Quota Nearly Exhausted</AlertTitle>
        <AlertDescription>You have used 85% of this month's quota. Clean up unused resources or upgrade.</AlertDescription>
      </Alert>

      <Alert variant="destructive">
        <span data-icon="" className="icon-[material-symbols--error-outline-rounded]" aria-hidden="true" />
        <AlertTitle>Connection Check Failed</AlertTitle>
        <AlertDescription>Unable to reach the target endpoint. Verify your credentials or network settings and try again.</AlertDescription>
      </Alert>
    </div>
  );
}`,
  action: `import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@kura-kit/ui/alert";
import { Button } from "@kura-kit/ui/button";

export function AlertWithAction() {
  return (
    <Alert className="max-w-lg">
      <span
        data-icon=""
        className="icon-[material-symbols--dark-mode-outline-rounded]"
        aria-hidden="true"
      />
      <AlertTitle>Dark Mode Ready</AlertTitle>
      <AlertDescription>
        Enable automatic switching in Preferences to match your system appearance.
      </AlertDescription>
      <AlertAction>
        <Button variant="outline" size="xs">
          Open Settings
        </Button>
      </AlertAction>
    </Alert>
  );
}`,
  titleOnly: `import { Alert, AlertTitle } from "@kura-kit/ui/alert";

export function AlertTitleOnly() {
  return (
    <Alert variant="info" className="max-w-lg">
      <span
        data-icon=""
        className="icon-[material-symbols--info-outline-rounded]"
        aria-hidden="true"
      />
      <AlertTitle>Read-only preview mode is active; some edit actions are temporarily locked.</AlertTitle>
    </Alert>
  );
}`,
} as const;
