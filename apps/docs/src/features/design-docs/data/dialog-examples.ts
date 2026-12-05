export const DIALOG_EXAMPLES = {
  hero: `import { Button } from "@kura-kit/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kura-kit/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@kura-kit/ui/field";
import { Input } from "@kura-kit/ui/input";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit Profile
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your account details below and click Save Changes when you are done.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="dialog-name" required>
              Name
            </FieldLabel>
            <Input id="dialog-name" defaultValue="Zhang San" />
          </Field>
          <Field>
            <FieldLabel htmlFor="dialog-username">Username</FieldLabel>
            <Input id="dialog-username" defaultValue="zhangsan" />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save Changes</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
  importCode: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kura-kit/ui/dialog";`,
  usageCode: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Open Dialog</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Continue?</DialogTitle>
      <DialogDescription>
        This action will apply the current settings immediately.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
      <DialogClose render={<Button />}>Confirm</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  noCloseButton: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    No Close Button
  </DialogTrigger>
  <DialogContent showCloseButton={false} className="sm:max-w-md">
    <DialogHeader className="pr-0">
      <DialogTitle>No Top-Right Close Button</DialogTitle>
      <DialogDescription>
        Pass showCloseButton={false} to hide the default top-right icon and guide dismissal through explicit footer actions.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter showCloseButton closeLabel="Got it" />
  </DialogContent>
</Dialog>`,
  scrollable: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Terms of Service
  </DialogTrigger>
  <DialogContent className="sm:max-w-lg">
    <DialogHeader>
      <DialogTitle>Terms of Service</DialogTitle>
      <DialogDescription>
        Please review the following terms carefully before continuing.
      </DialogDescription>
    </DialogHeader>
    <div className="-mx-6 max-h-[50vh] space-y-4 overflow-y-auto border-y border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
      {Array.from({ length: 10 }, (_, index) => (
        <p key={index}>
          Section {index + 1}: By using this service, you agree to comply with applicable usage guidelines, safeguard your account credentials, and take responsibility for activity under your account.
        </p>
      ))}
    </div>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>Decline</DialogClose>
      <DialogClose render={<Button />}>Accept & Continue</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  nested: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Open Nested Dialog
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Project Settings</DialogTitle>
      <DialogDescription>
        Manage general settings for this project or trigger a secondary confirmation dialog.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
      <Dialog>
        <DialogTrigger render={<Button variant="destructive" />}>
          Delete Project
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
            <DialogDescription>
              This action cannot be undone and all project data will be permanently lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Back</DialogClose>
            <DialogClose render={<Button variant="destructive" />}>
              Confirm Delete
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
} as const;
