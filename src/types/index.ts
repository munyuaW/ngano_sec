import type { IconName } from "@/components/ui/icon";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
  icon: IconName;
}

export interface NavGroupItem {
  label: string;
  icon: IconName;
  basePath: string;
  children: NavLinkItem[];
}

export type NavEntry =
  | ({ type: "link" } & NavLinkItem)
  | ({ type: "group" } & NavGroupItem);

export interface ContactDetails {
  phone: { display: string; href: string };
  email: string;
  postalAddress: string;
  location: string;
  officeHours: string;
}

export interface PaymentDetail {
  label: string;
  value: string;
}

export interface HeroSlide {
  image: ImageAsset;
  title: string;
  caption: string;
}

export interface LeadershipStatement {
  role: string;
  name: string;
  image: ImageAsset;
  paragraphs: string[];
}

export interface ContentBlock {
  id?: string;
  title: string;
  paragraphs: string[];
}

export type NewsItemKind = "event" | "news";

export interface NewsItem {
  kind: NewsItemKind;
  title: string;
  date: string;
  displayDate: string;
  body: string;
}

export interface SubjectGroup {
  title: string;
  subjects: string[];
  description: string;
  link: string;
}

export interface DownloadItem {
  title: string;
  file: string;
}

export interface ExternalResource {
  title: string;
  url: string;
}

export interface Testimonial {
  name: string;
  classYear: number;
  currentRole: string;
  image: ImageAsset;
  quote: string;
}

export interface Department {
  name: string;
  headImage: ImageAsset;
  subjects?: string[];
  statementTitle: string;
  statement: string;
  featureImage?: ImageAsset;
}

export interface DepartmentCategory {
  slug: string;
  name: string;
  icon: IconName;
  summary: string;
  departments: Department[];
}

export type PortalId = "students" | "staff" | "alumni";

export interface Portal {
  id: PortalId;
  label: string;
  title: string;
  description: string;
  icon: IconName;
  usernameLabel: string;
  usernameType: "text" | "email";
  usernamePlaceholder: string;
  helpText: string;
}
