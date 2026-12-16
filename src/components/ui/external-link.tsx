import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  showIcon?: boolean;
}

export function ExternalLink({
  href,
  className,
  children,
  showIcon = true,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline",
        className,
      )}
      {...props}>
      {children}
      {showIcon ?
        <Icon name="external" size={16} />
      : null}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
