import type { NavEntry } from "@/types";
import { departmentCategories } from "./departments";
import { portals } from "./portals";

export const navigation: NavEntry[] = [
  { type: "link", label: "Home", to: "/", icon: "home" },
  { type: "link", label: "About", to: "/#about", icon: "info" },
  { type: "link", label: "CBE Pathways", to: "/#cbe", icon: "landmark" },
  { type: "link", label: "Contact", to: "/#contact", icon: "phone" },
  {
    type: "group",
    label: "Departments",
    icon: "building",
    basePath: "/departments",
    children: departmentCategories.map((category) => ({
      label: category.name,
      to: `/departments/${category.slug}`,
      icon: category.icon,
    })),
  },
  {
    type: "group",
    label: "Portals",
    icon: "lock",
    basePath: "/portals",
    children: portals.map((portal) => ({
      label: portal.label,
      to: `/portals/${portal.id}`,
      icon: portal.icon,
    })),
  },
  { type: "link", label: "Resources", to: "/#resources", icon: "folder" },
  { type: "link", label: "Gallery", to: "/#gallery", icon: "images" },
  { type: "link", label: "Calendar", to: "/#news", icon: "calendar" },
  { type: "link", label: "Location", to: "/#location", icon: "mapPin" },
];
