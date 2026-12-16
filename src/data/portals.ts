import type { Portal, PortalId } from "@/types";

export const portals: Portal[] = [
  {
    id: "students",
    label: "Students",
    title: "Student Portal",
    description: "Access grades, timetables and school announcements.",
    icon: "presentation",
    usernameLabel: "Admission number",
    usernameType: "text",
    usernamePlaceholder: "e.g. 3467",
    helpText: "Use the admission number issued at enrollment.",
  },
  {
    id: "staff",
    label: "Staff",
    title: "Staff Portal",
    description:
      "Manage classes, attendance, lesson plans and internal communications.",
    icon: "bookOpen",
    usernameLabel: "Staff email",
    usernameType: "email",
    usernamePlaceholder: "e.g. mrjohndoe@gmail.com",
    helpText: "Contact IT support if you need a password reset.",
  },
  {
    id: "alumni",
    label: "Alumni",
    title: "Alumni Portal",
    description:
      "Stay connected with events, giving opportunities and class updates.",
    icon: "graduationCap",
    usernameLabel: "Alumni email",
    usernameType: "email",
    usernamePlaceholder: "e.g. mdmjanedoe@yahoo.com",
    helpText:
      "First time here? Use the activation link from your invite email.",
  },
];

export const defaultPortalId: PortalId = "students";

export function getPortal(id: string | undefined) {
  return portals.find((portal) => portal.id === id);
}
