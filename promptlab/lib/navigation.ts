export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "Prompts", href: "/prompts" },
  { label: "Eval Runs", href: "/runs" },
  { label: "Settings", href: "/settings" },
  { label: "Health", href: "/health" },
];
