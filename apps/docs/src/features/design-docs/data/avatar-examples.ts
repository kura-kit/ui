export const AVATAR_EXAMPLES = {
  hero: `import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@kura-kit/ui/avatar";

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Avatar>
        <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
        <AvatarFallback>ZS</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarImage src="/avatars/lisi.png" alt="Li Si" />
        <AvatarFallback>LS</AvatarFallback>
        <AvatarBadge className="bg-success" />
      </Avatar>

      <AvatarGroup>
        <Avatar>
          <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
          <AvatarFallback>ZS</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="/avatars/lisi.png" alt="Li Si" />
          <AvatarFallback>LS</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="/avatars/wangwu.png" alt="Wang Wu" />
          <AvatarFallback>WW</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}`,
  importCode: `import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@kura-kit/ui/avatar";`,
  usageCode: `<Avatar>
  <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
  <AvatarFallback>ZS</AvatarFallback>
</Avatar>`,
  sizes: `<div className="flex items-center gap-4">
  <Avatar size="sm">
    <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
    <AvatarFallback>ZS</AvatarFallback>
  </Avatar>
  <Avatar size="default">
    <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
    <AvatarFallback>ZS</AvatarFallback>
  </Avatar>
  <Avatar size="lg">
    <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
    <AvatarFallback>ZS</AvatarFallback>
  </Avatar>
</div>`,
  fallback: `<div className="flex items-center gap-4">
  <Avatar>
    <AvatarImage src="/avatars/missing.png" alt="Zhang San" />
    <AvatarFallback>ZS</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>Zhang</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback aria-label="Default user">
      <span className="icon-[material-symbols--person-outline-rounded] size-4" aria-hidden="true" />
    </AvatarFallback>
  </Avatar>
</div>`,
  badge: `<div className="flex items-center gap-5">
  <Avatar>
    <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
    <AvatarFallback>ZS</AvatarFallback>
    <AvatarBadge className="bg-success" />
  </Avatar>
  <Avatar>
    <AvatarImage src="/avatars/lisi.png" alt="Li Si" />
    <AvatarFallback>LS</AvatarFallback>
    <AvatarBadge className="bg-warning" />
  </Avatar>
  <Avatar size="lg">
    <AvatarImage src="/avatars/wangwu.png" alt="Wang Wu" />
    <AvatarFallback>WW</AvatarFallback>
    <AvatarBadge>
      <span data-icon="" className="icon-[material-symbols--check-rounded]" aria-hidden="true" />
    </AvatarBadge>
  </Avatar>
</div>`,
  group: `<div className="flex flex-col items-start gap-4">
  <AvatarGroup>
    <Avatar>
      <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
      <AvatarFallback>ZS</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarImage src="/avatars/lisi.png" alt="Li Si" />
      <AvatarFallback>LS</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarImage src="/avatars/wangwu.png" alt="Wang Wu" />
      <AvatarFallback>WW</AvatarFallback>
    </Avatar>
    <AvatarGroupCount>+3</AvatarGroupCount>
  </AvatarGroup>

  <AvatarGroup>
    <Avatar size="lg">
      <AvatarImage src="/avatars/zhangsan.png" alt="Zhang San" />
      <AvatarFallback>ZS</AvatarFallback>
    </Avatar>
    <Avatar size="lg">
      <AvatarImage src="/avatars/lisi.png" alt="Li Si" />
      <AvatarFallback>LS</AvatarFallback>
    </Avatar>
    <Avatar size="lg">
      <AvatarImage src="/avatars/wangwu.png" alt="Wang Wu" />
      <AvatarFallback>WW</AvatarFallback>
    </Avatar>
    <AvatarGroupCount>+5</AvatarGroupCount>
  </AvatarGroup>
</div>`,
} as const;
