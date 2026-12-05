export interface DesignNavItem {
  title: string;
  href: string;
  badge?: string;
}

export interface DesignNavGroup {
  label: string;
  items: readonly DesignNavItem[];
}

export const DESIGN_NAV_GROUPS: readonly DesignNavGroup[] = [
  {
    label: "Sections",
    items: [
      { title: "Introduction", href: "/introduction" },
      { title: "Usage", href: "/usage" },
      { title: "Colors", href: "/colors" },
      { title: "Components", href: "/components" },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "Alert", href: "/components/alert" },
      { title: "Avatar", href: "/components/avatar" },
      { title: "Badge", href: "/components/badge" },
      { title: "Button", href: "/components/button" },
      { title: "Checkbox", href: "/components/checkbox" },
      { title: "Combobox", href: "/components/combobox" },
      { title: "Dialog", href: "/components/dialog" },
      { title: "Drawer", href: "/components/drawer" },
      { title: "Empty", href: "/components/empty" },
      { title: "Field", href: "/components/field" },
      { title: "Input", href: "/components/input" },
      { title: "Item", href: "/components/item" },
      { title: "Label", href: "/components/label" },
      { title: "OTP Field", href: "/components/otp-field" },
      { title: "Progress", href: "/components/progress" },
      { title: "Radio Group", href: "/components/radio-group" },
      { title: "Select", href: "/components/select" },
      { title: "Skeleton", href: "/components/skeleton" },
      { title: "Spinner", href: "/components/spinner" },
      { title: "Switch", href: "/components/switch" },
      { title: "Toast", href: "/components/toast" },
    ],
  },
];

const FLAT_NAV_ITEMS: readonly DesignNavItem[] = DESIGN_NAV_GROUPS.flatMap(
  (group) => group.items,
);

export function getAdjacentNavItems(pathname: string): {
  prev: DesignNavItem | null;
  next: DesignNavItem | null;
} {
  const index = FLAT_NAV_ITEMS.findIndex((item) => item.href === pathname);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: FLAT_NAV_ITEMS[index - 1] ?? null,
    next: FLAT_NAV_ITEMS[index + 1] ?? null,
  };
}
