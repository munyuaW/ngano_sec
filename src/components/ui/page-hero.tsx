import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";

interface PageHeroProps {
  title: string;
  description?: string;
  image?: ImageAsset;
  children?: ReactNode;
}

export function PageHero({
  title,
  description,
  image,
  children,
}: PageHeroProps) {
  return (
    <header className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      {image ?
        <img
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 -z-10 size-full object-cover opacity-30"
        />
      : null}
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 md:px-8 md:py-20">
        <h1 className="text-balance text-4xl font-bold text-navy-foreground md:text-5xl">
          {title}
        </h1>
        {description ?
          <p className="max-w-2xl text-pretty text-lg text-navy-muted">
            {description}
          </p>
        : null}
        {children}
      </div>
    </header>
  );
}
