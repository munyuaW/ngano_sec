import { useId, useState } from "react";
import { Link, useLocation } from "react-router";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { isNavTargetActive } from "@/lib/nav";
import type { NavEntry, NavGroupItem, NavLinkItem } from "@/types";

const itemClasses =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-base font-semibold transition-colors";

function MobileMenuLink({
  item,
  nested = false,
}: {
  item: NavLinkItem;
  nested?: boolean;
}) {
  const location = useLocation();
  const active = isNavTargetActive(item.to, location);

  return (
    <Link
      to={item.to}
      aria-current={active ? "page" : undefined}
      className={cn(
        itemClasses,
        nested && "text-[0.95rem] font-normal",
        active ?
          "bg-primary text-primary-foreground"
        : "text-navy-muted hover:bg-navy-soft hover:text-navy-foreground",
      )}>
      <Icon name={item.icon} size={nested ? 16 : 20} />
      {item.label}
    </Link>
  );
}

function MobileMenuGroup({ group }: { group: NavGroupItem }) {
  const location = useLocation();
  const containsActive = isNavTargetActive(group.basePath, location);
  const [expanded, setExpanded] = useState(containsActive);
  const listId = useId();
  const open = expanded || containsActive;

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setExpanded(!open)}
        className={cn(
          itemClasses,
          containsActive ?
            "text-navy-foreground"
          : "text-navy-muted hover:bg-navy-soft hover:text-navy-foreground",
        )}>
        <Icon name={group.icon} />
        <span className="flex-1 text-left">{group.label}</span>
        <Icon
          name="chevronDown"
          size={16}
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>
      <ul
        id={listId}
        hidden={!open}
        className="ml-5 mt-1 flex flex-col gap-1 border-l border-navy-soft pl-3">
        {group.children.map((child) => (
          <li key={child.to}>
            <MobileMenuLink item={child} nested />
          </li>
        ))}
      </ul>
    </li>
  );
}

export function MobileMenuNav({ items }: { items: NavEntry[] }) {
  return (
    <nav aria-label="Main">
      <ul className="flex flex-col gap-1">
        {items.map((item) =>
          item.type === "group" ?
            <MobileMenuGroup key={item.label} group={item} />
          : <li key={item.to}>
              <MobileMenuLink item={item} />
            </li>,
        )}
      </ul>
    </nav>
  );
}
