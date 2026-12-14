import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { SidebarNav } from "./sidebar-nav";

interface SidebarProps {
  id: string;
  isDesktop: boolean;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ id, isDesktop, open, onClose }: SidebarProps) {
  const panelRef = useRef<HTMLElement>(null);
  const isDrawerOpen = !isDesktop && open;

  useEffect(() => {
    if (!isDrawerOpen) return;
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [isDrawerOpen, onClose]);

  return (
    <>
      {isDrawerOpen ? <div aria-hidden="true" className="fixed inset-0 z-40 bg-navy/60" onClick={onClose} /> : null}
      <aside
        id={id}
        ref={panelRef}
        aria-label="Site navigation"
        inert={!isDesktop && !open}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-6 overflow-y-auto bg-navy p-4 transition-transform lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <Link to="/" className="flex items-center gap-3 rounded-lg p-1 text-navy-foreground">
            <img src={site.logo.src} alt="" width={52} height={52} className="size-13 rounded-md" />
            <span className="flex flex-col">
              <span className="font-serif text-lg font-bold leading-tight">{site.shortName}</span>
              <span className="text-sm italic text-navy-muted">{site.motto}</span>
            </span>
          </Link>
          {!isDesktop ? (
            <Button variant="inverse" size="icon" onClick={onClose} aria-label="Close menu">
              <Icon name="close" />
            </Button>
          ) : null}
        </div>
        <SidebarNav items={navigation} />
      </aside>
    </>
  );
}
