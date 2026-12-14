import { Link } from "react-router";
import { contact, site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

interface SiteHeaderProps {
  menuId: string;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

export function SiteHeader({ menuId, menuOpen, onOpenMenu }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="flex items-center justify-between gap-4 px-4 py-2 md:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            <Icon name="menu" size={24} />
          </Button>
          <Link to="/" className="font-serif text-lg font-bold text-navy">
            {site.shortName}
          </Link>
        </div>
        <ul aria-label="Quick contact" className="ml-auto flex items-center gap-x-6 text-sm text-muted-foreground">
          <li>
            <a href={contact.phone.href} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
              <Icon name="phone" size={16} />
              <span className="hidden sm:inline">{contact.phone.display}</span>
              <span className="sr-only sm:hidden">Call {contact.phone.display}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
              <Icon name="mail" size={16} />
              <span className="hidden md:inline">{contact.email}</span>
              <span className="sr-only md:hidden">Email {contact.email}</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
