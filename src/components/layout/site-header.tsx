import { Link } from "react-router";
import { navigation } from "@/data/navigation";
import { contact, site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { DesktopNav } from "./desktop-nav";

interface SiteHeaderProps {
  menuId: string;
  menuOpen: boolean;
  onOpenMenu: () => void;
}

export function SiteHeader({ menuId, menuOpen, onOpenMenu }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="hidden bg-navy text-navy-muted xl:block">
        <ul
          aria-label="Quick contact"
          className="mx-auto flex h-9 max-w-7xl items-center justify-end gap-6 px-8 text-sm">
          <li>
            <a
              href={contact.phone.href}
              className="inline-flex items-center gap-2 hover:text-navy-foreground">
              <Icon name="phone" size={14} />
              {contact.phone.display}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 hover:text-navy-foreground">
              <Icon name="mail" size={14} />
              {contact.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-8 xl:h-20">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMenu}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          className="xl:hidden">
          <Icon name="menu" size={24} />
        </Button>

        <Link to="/" className="flex shrink-0 items-center gap-3 rounded-lg">
          <img
            src={site.logo.src}
            alt=""
            width={48}
            height={48}
            className="hidden size-12 rounded-md sm:block"
          />
          <span className="flex flex-col">
            <span className="font-serif text-lg font-bold leading-tight text-navy">
              {site.shortName}
            </span>
            <span className="hidden text-xs italic text-muted-foreground sm:block">
              {site.motto}
            </span>
          </span>
        </Link>

        <DesktopNav items={navigation} className="ml-auto hidden xl:block" />

        <ul
          aria-label="Quick contact"
          className="ml-auto flex items-center gap-1 text-muted-foreground xl:hidden">
          <li>
            <a
              href={contact.phone.href}
              className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-primary-soft hover:text-primary">
              <Icon name="phone" size={20} />
              <span className="sr-only">Call {contact.phone.display}</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-primary-soft hover:text-primary">
              <Icon name="mail" size={20} />
              <span className="sr-only">Email {contact.email}</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
