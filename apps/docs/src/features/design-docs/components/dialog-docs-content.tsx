"use client";

import { ApiTable } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import {
  DIALOG_API_ROWS,
  DIALOG_SUBCOMPONENTS_API_ROWS,
} from "@/features/design-docs/data/dialog-api";
import { DIALOG_EXAMPLES } from "@/features/design-docs/data/dialog-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import { Button } from "@kura-kit/ui/button";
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

export function DialogDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={DIALOG_EXAMPLES.hero}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Edit Profile
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Update your account details here and click Save changes when you&apos;re done.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="dialog-name" required>
                  Name
                </FieldLabel>
                <Input id="dialog-name" defaultValue="Alex Chen" />
              </Field>
              <Field>
                <FieldLabel htmlFor="dialog-username">Username</FieldLabel>
                <Input id="dialog-username" defaultValue="alexchen" />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <DialogClose render={<Button />}>Save changes</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/dialog">
        <div className="flex flex-col gap-4">
          <CodeBlock code={DIALOG_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={DIALOG_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="no-close-button"
            title="Without Close Button"
            level={3}
            description="Disable the default top-right close icon with `showCloseButton={false}` and use `DialogFooter`'s `showCloseButton` prop or a custom `DialogClose` button instead."
          >
            <PreviewStage code={DIALOG_EXAMPLES.noCloseButton}>
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>
                  Hide Close Button
                </DialogTrigger>
                <DialogContent showCloseButton={false} className="sm:max-w-md">
                  <DialogHeader className="pr-0">
                    <DialogTitle>No Top-Right Close Button</DialogTitle>
                    <DialogDescription>
                      Passing showCloseButton=&#123;false&#125; hides the default top-right icon so dismissal is handled explicitly by footer actions.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter showCloseButton closeLabel="Got it" />
                </DialogContent>
              </Dialog>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="scrollable"
            title="Scrollable Content"
            level={3}
            description="Place an `overflow-y-auto` container between `DialogHeader` and `DialogFooter` to keep the header and footer pinned."
          >
            <PreviewStage code={DIALOG_EXAMPLES.scrollable}>
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>
                  View Terms of Service
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Terms of Service</DialogTitle>
                    <DialogDescription>
                      Please read the following terms carefully before continuing.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="-mx-6 max-h-[50vh] space-y-4 overflow-y-auto border-y border-border px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                    {Array.from({ length: 10 }, (_, index) => (
                      <p key={index}>
                        Section {index + 1}: By using this service, you agree to comply with applicable usage guidelines, safeguard your account credentials, and accept responsibility for activity under your account.
                      </p>
                    ))}
                  </div>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Decline
                    </DialogClose>
                    <DialogClose render={<Button />}>Accept &amp; Continue</DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="nested"
            title="Nested Dialogs"
            level={3}
            description="Powered by Base UI's native `--nested-dialogs` depth variable, opening a secondary confirmation dialog shifts, scales down, and dims the parent dialog underneath."
          >
            <PreviewStage code={DIALOG_EXAMPLES.nested}>
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>
                  Open Nested Dialog
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Project Settings</DialogTitle>
                    <DialogDescription>
                      Manage general project settings here or open a secondary confirmation dialog.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Close
                    </DialogClose>
                    <Dialog>
                      <DialogTrigger render={<Button variant="destructive" />}>
                        Delete Project
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-sm">
                        <DialogHeader>
                          <DialogTitle>Delete this project?</DialogTitle>
                          <DialogDescription>
                            This action cannot be undone and all data will be permanently lost. Please confirm to proceed.
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                          <DialogClose render={<Button variant="outline" />}>
                            Back
                          </DialogClose>
                          <DialogClose render={<Button variant="destructive" />}>
                            Confirm Delete
                          </DialogClose>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/dialog`, automatically handling modal focus trapping, scroll locking, nested depth variables, and `Escape` key dismissal."
      >
        <div className="flex flex-col gap-6">
          <ApiTable title="Dialog" rows={DIALOG_API_ROWS} />
          <ApiTable title="Subcomponents" rows={DIALOG_SUBCOMPONENTS_API_ROWS} />
        </div>
      </DocSection>
    </>
  );
}
