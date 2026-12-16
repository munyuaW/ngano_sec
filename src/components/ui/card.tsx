import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardElement = "div" | "article" | "li";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement;
}

export function Card({
  as: Component = "div",
  className,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-(--radius-card) border border-border bg-surface p-6 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border bg-background px-2.5 py-1 text-sm text-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}
