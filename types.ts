
export interface Program {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  image: string;
}

export interface Facility {
  name: string;
  description: string;
  image: string;
}

export interface NavItem {
  label: string;
  href?: string;
  submenu?: { label: string; href: string }[];
}
