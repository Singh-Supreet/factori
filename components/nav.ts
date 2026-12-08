export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "#" },
  { label: "Manufacturing", href: "#" },
  { label: "Live stock", href: "#", active: true },
  { label: "Launch a store", href: "#" },
  { label: "Experience centres", href: "#" },
  { label: "Clients", href: "#" },
];
