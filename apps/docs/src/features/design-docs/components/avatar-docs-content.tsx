import { ApiTable, type ApiRow } from "@/features/design-docs/components/api-table";
import { CodeBlock } from "@/features/design-docs/components/code-block";
import { DocSection } from "@/features/design-docs/components/doc-section";
import { InstallationTabs } from "@/features/design-docs/components/installation-tabs";
import { PreviewStage } from "@/features/design-docs/components/preview-stage";
import { AVATAR_EXAMPLES } from "@/features/design-docs/data/avatar-examples";
import type { ComponentSourceFile } from "@/features/design-docs/utils/read-component-source";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@kura-kit/ui/avatar";

function createDemoAvatarUri(bg: string, fg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${bg}"/><circle cx="40" cy="31" r="13" fill="${fg}" opacity="0.92"/><path d="M11 80 A29 29 0 0 1 69 80 Z" fill="${fg}" opacity="0.92"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DEMO_AVATARS = {
  zhangsan: createDemoAvatarUri("#d0e4ff", "#1157ce"),
  lisi: createDemoAvatarUri("#beefbb", "#006c35"),
  wangwu: createDemoAvatarUri("#ffdcc3", "#9a4600"),
} as const;

const AVATAR_API_ROWS: readonly ApiRow[] = [
  {
    prop: "Avatar (size)",
    type: '"sm" | "default" | "lg"',
    defaultValue: '"default"',
    description: "Avatar size presets corresponding to 24px, 32px, and 40px, automatically scaling badges and fallback text.",
  },
  {
    prop: "AvatarImage (src / keepMounted)",
    type: "Avatar.Image.Props",
    defaultValue: "keepMounted=false",
    description:
      "Renders the image using Base UI `Avatar.Image`; set `keepMounted` for lazy loading or framework image components, with `onLoadingStatusChange` support.",
  },
  {
    prop: "AvatarFallback (delay)",
    type: "Avatar.Fallback.Props",
    defaultValue: "delay=0",
    description:
      "Fallback content shown when the image is missing, loading, or fails to load; text inputs automatically display the first character (uppercased for Latin letters), and icons or `delay` are also supported.",
  },
  {
    prop: "AvatarBadge",
    type: 'ComponentPropsWithRef<"span">',
    defaultValue: "—",
    description: "Bottom-right status dot or micro icon badge that scales automatically with the parent `Avatar` size.",
  },
  {
    prop: "AvatarGroup / AvatarGroupCount",
    type: 'ComponentPropsWithRef<"div">',
    defaultValue: "—",
    description: "Overlapping avatar stack with negative spacing and an overflow counter chip (e.g. `+3`) that matches the group's `sm` / `default` / `lg` size.",
  },
];

export function AvatarDocsContent({
  sources,
}: {
  sources: readonly ComponentSourceFile[];
}) {
  return (
    <>
      <PreviewStage code={AVATAR_EXAMPLES.hero}>
        <div className="flex flex-wrap items-center gap-8">
          <Avatar>
            <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>

          <Avatar>
            <AvatarImage src={DEMO_AVATARS.lisi} alt="Sam" />
            <AvatarFallback>S</AvatarFallback>
            <AvatarBadge className="bg-success" />
          </Avatar>

          <AvatarGroup>
            <Avatar>
              <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src={DEMO_AVATARS.lisi} alt="Sam" />
              <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src={DEMO_AVATARS.wangwu} alt="Jordan" />
              <AvatarFallback>J</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </PreviewStage>

      <DocSection id="installation" title="Installation">
        <InstallationTabs
          dependencies="@base-ui/react tailwind-merge"
          sources={sources}
        />
      </DocSection>

      <DocSection id="usage" title="Usage" tag="@kura-kit/ui/avatar">
        <div className="flex flex-col gap-4">
          <CodeBlock code={AVATAR_EXAMPLES.importCode} language="tsx" />
          <CodeBlock code={AVATAR_EXAMPLES.usageCode} language="tsx" />
        </div>
      </DocSection>

      <DocSection id="examples" title="Examples">
        <div className="flex flex-col gap-10">
          <DocSection
            id="sizes"
            title="Sizes"
            level={3}
            description="Switch between `sm` (24px), `default` (32px), and `lg` (40px) via the `size` prop."
          >
            <PreviewStage code={AVATAR_EXAMPLES.sizes}>
              <div className="flex items-center gap-4">
                <Avatar size="sm">
                  <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Avatar size="default">
                  <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="fallback"
            title="Fallback"
            level={3}
            description="Displays `AvatarFallback` automatically when no image is provided or loading fails; text values extract a single character, and icons are also supported."
          >
            <PreviewStage code={AVATAR_EXAMPLES.fallback}>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src="/avatars/missing.png" alt="Alex" />
                  <AvatarFallback>Alex</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>Jordan</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback aria-label="Default user">
                    <span
                      className="icon-[material-symbols--person-outline-rounded] size-4"
                      aria-hidden="true"
                    />
                  </AvatarFallback>
                </Avatar>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="badge"
            title="Status Badge"
            level={3}
            description="Add `AvatarBadge` inside `Avatar` to display a status indicator."
          >
            <PreviewStage code={AVATAR_EXAMPLES.badge}>
              <div className="flex items-center gap-5">
                <Avatar>
                  <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                  <AvatarFallback>A</AvatarFallback>
                  <AvatarBadge className="bg-success" />
                </Avatar>
                <Avatar>
                  <AvatarImage src={DEMO_AVATARS.lisi} alt="Sam" />
                  <AvatarFallback>S</AvatarFallback>
                  <AvatarBadge className="bg-warning" />
                </Avatar>
                <Avatar size="lg">
                  <AvatarImage src={DEMO_AVATARS.wangwu} alt="Jordan" />
                  <AvatarFallback>J</AvatarFallback>
                  <AvatarBadge>
                    <span
                      data-icon=""
                      className="icon-[material-symbols--check-rounded]"
                      aria-hidden="true"
                    />
                  </AvatarBadge>
                </Avatar>
              </div>
            </PreviewStage>
          </DocSection>

          <DocSection
            id="group"
            title="Avatar Group & Overflow Count"
            level={3}
            description="Stack avatars with `AvatarGroup` and `AvatarGroupCount`; the counter chip adapts automatically to the group size."
          >
            <PreviewStage code={AVATAR_EXAMPLES.group}>
              <div className="flex flex-col items-start gap-4">
                <AvatarGroup>
                  <Avatar>
                    <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarImage src={DEMO_AVATARS.lisi} alt="Sam" />
                    <AvatarFallback>S</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarImage src={DEMO_AVATARS.wangwu} alt="Jordan" />
                    <AvatarFallback>J</AvatarFallback>
                  </Avatar>
                  <AvatarGroupCount>+3</AvatarGroupCount>
                </AvatarGroup>

                <AvatarGroup>
                  <Avatar size="lg">
                    <AvatarImage src={DEMO_AVATARS.zhangsan} alt="Alex" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <Avatar size="lg">
                    <AvatarImage src={DEMO_AVATARS.lisi} alt="Sam" />
                    <AvatarFallback>S</AvatarFallback>
                  </Avatar>
                  <Avatar size="lg">
                    <AvatarImage src={DEMO_AVATARS.wangwu} alt="Jordan" />
                    <AvatarFallback>J</AvatarFallback>
                  </Avatar>
                  <AvatarGroupCount>+5</AvatarGroupCount>
                </AvatarGroup>
              </div>
            </PreviewStage>
          </DocSection>
        </div>
      </DocSection>

      <DocSection
        id="api"
        title="API Reference"
        description="Built on `@base-ui/react/avatar`, automatically tracking image loading state and switching smoothly to fallback content on failure."
      >
        <ApiTable title="Avatar Subcomponents" rows={AVATAR_API_ROWS} />
      </DocSection>
    </>
  );
}
