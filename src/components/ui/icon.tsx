import {
  ArrowUp,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  GraduationCap,
  Guitar,
  Heart,
  House,
  Images,
  Info,
  Landmark,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Pause,
  Phone,
  Play,
  Presentation,
  Quote,
  Stamp,
  Users,
  Volleyball,
  X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  arrowUp: ArrowUp,
  bookOpen: BookOpen,
  building: Building2,
  calendar: CalendarDays,
  check: CircleCheck,
  chevronDown: ChevronDown,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  close: X,
  download: Download,
  external: ExternalLink,
  eye: Eye,
  eyeOff: EyeOff,
  folder: FolderOpen,
  graduationCap: GraduationCap,
  guitar: Guitar,
  heart: Heart,
  home: House,
  images: Images,
  info: Info,
  landmark: Landmark,
  lock: LockKeyhole,
  mail: Mail,
  mapPin: MapPin,
  menu: Menu,
  pause: Pause,
  phone: Phone,
  play: Play,
  presentation: Presentation,
  quote: Quote,
  stamp: Stamp,
  users: Users,
  volleyball: Volleyball,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 20, className }: IconProps) {
  const Component = icons[name];
  return (
    <Component
      size={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}
