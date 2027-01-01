export interface NavItem {
  label: string;
  to: string;
}

export const SITE_META = {
  brand: "Yashvi Dave",
  monogram: "YD",
  tagline: "Computer Engineering · Full-Stack & AI",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
];
