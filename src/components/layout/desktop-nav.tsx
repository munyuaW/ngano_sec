import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";
import { Link, useLocation } from "react-router";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { isNavTargetActive } from "@/lib/nav";
import type { NavEntry, NavGroupItem, NavLinkItem } from "@/types";

const HOVER_CLOSE_DELAY_MS = 150;

const itemClasses =
  "inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition-colors";

function stateClasses(active: boolean) {
  return active ?
      "bg-primary-soft text-primary"
    : "text-foreground hover:bg-primary-soft hover:text-primary";
}

function DesktopLink({ item }: { item: NavLinkItem }) {
  const location = useLocation();
  const active = isNavTargetActive(item.to, location);

  return (
    <Link
      to={item.to}
      aria-current={active ? "page" : undefined}
      className={cn(itemClasses, stateClasses(active))}>
      {item.label}
    </Link>
  );
}

function DesktopGroup({ group }: { group: NavGroupItem }) {
  const location = useLocation();
  const containsActive = isNavTargetActive(group.basePath, location);
  const [menu, setMenu] = useState({ open: false, locationKey: location.key });
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointerType = useRef<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Closes automatically after navigating to one of the child links.
  const isOpen = menu.open && menu.locationKey === location.key;

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const show = () => {
    cancelClose();
    setMenu({ open: true, locationKey: location.key });
  };
  const hide = () => {
    cancelClose();
    setMenu((current) => ({ ...current, open: false }));
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") show();
  };

  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = window.setTimeout(hide, HOVER_CLOSE_DELAY_MS);
  };

  // Mouse users already opened the menu by hovering, so a click keeps it open
  // rather than toggling it shut. Touch and keyboard clicks toggle.
  const handleClick = () => {
    if (lastPointerType.current === "mouse") show();
    else if (isOpen) hide();
    else show();
    lastPointerType.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && isOpen) {
      event.stopPropagation();
      hide();
      triggerRef.current?.focus();
    }
  };

  const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      hide();
  };

  return (
    <li
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onPointerDown={(event) => {
          lastPointerType.current = event.pointerType;
        }}
        onClick={handleClick}
        className={cn(itemClasses, stateClasses(containsActive || isOpen))}>
        {group.label}
        <Icon
          name="chevronDown"
          size={16}
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>
      {/* Top padding bridges the gap so the pointer can travel into the menu without closing it. */}
      <div
        id={menuId}
        hidden={!isOpen}
        className="absolute left-0 top-full z-40 pt-2">
        <ul className="flex min-w-60 flex-col gap-1 rounded-card border border-border bg-surface p-2 shadow-lg">
          {group.children.map((child) => {
            const active = isNavTargetActive(child.to, location);
            return (
              <li key={child.to}>
                <Link
                  to={child.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                    active ?
                      "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-primary-soft hover:text-primary",
                  )}>
                  <Icon name={child.icon} size={16} />
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

export function DesktopNav({
  items,
  className,
}: {
  items: NavEntry[];
  className?: string;
}) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-1">
        {items.map((item) =>
          item.type === "group" ?
            <DesktopGroup key={item.label} group={item} />
          : <li key={item.to}>
              <DesktopLink item={item} />
            </li>,
        )}
      </ul>
    </nav>
  );
}
