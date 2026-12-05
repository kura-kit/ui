export const PROGRESS_EXAMPLES = {
  hero: `import { Progress, ProgressLabel, ProgressValue } from "@kura-kit/ui/progress";

export function ProgressDemo() {
  return (
    <Progress value={62} className="max-w-sm">
      <ProgressLabel>Syncing data</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}`,
  importCode: `import { Progress, ProgressLabel, ProgressValue } from "@kura-kit/ui/progress";`,
  usageCode: `<Progress value={60} />`,
  sizes: `import { Progress } from "@kura-kit/ui/progress";

export function ProgressSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={72} size="xs" aria-label="Extra small progress bar" />
      <Progress value={72} size="sm" aria-label="Small progress bar" />
      <Progress value={72} size="default" aria-label="Default progress bar" />
      <Progress value={72} size="lg" aria-label="Large progress bar" />
    </div>
  );
}`,
  linear: `import { Progress, ProgressLabel } from "@kura-kit/ui/progress";

export function ProgressIndeterminateLinear() {
  return (
    <Progress value={null} indeterminateVariant="linear" className="max-w-sm">
      <ProgressLabel>Searching resources</ProgressLabel>
    </Progress>
  );
}`,
  trickle: `import { Button } from "@kura-kit/ui/button";
import { Progress, ProgressLabel } from "@kura-kit/ui/progress";
import { useState } from "react";

export function ProgressIndeterminateTrickle() {
  const [runId, setRunId] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress
        key={runId}
        value={done ? 100 : null}
        indeterminateVariant="trickle"
      >
        <ProgressLabel>{done ? "Complete" : "Navigating"}</ProgressLabel>
      </Progress>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="xs"
          onClick={() => {
            setDone(false);
            setRunId((n) => n + 1);
          }}
        >
          Replay
        </Button>
        <Button size="xs" onClick={() => setDone(true)}>
          Complete
        </Button>
      </div>
    </div>
  );
}`,
} as const;
