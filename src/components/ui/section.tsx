import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  description,
  children,
  className,
}: SectionProps) {
  const headingId = useId();

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={id ? -1 : undefined}
      className={cn("flex flex-col gap-8", className)}>
      <SectionHeading id={headingId} title={title} description={description} />
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  description,
  level = 2,
}: {
  id?: string;
  title: string;
  description?: string;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-col gap-2">
      <Heading
        id={id}
        className={cn(
          "text-balance font-bold",
          level === 2 ? "text-3xl md:text-4xl" : "text-2xl",
        )}>
        {title}
      </Heading>
      <span aria-hidden="true" className="h-1 w-12 rounded-full bg-primary" />
      {description ?
        <p className="max-w-prose text-pretty text-muted-foreground">
          {description}
        </p>
      : null}
    </div>
  );
}
