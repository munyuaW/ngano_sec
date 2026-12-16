import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { cn } from "@/lib/cn";
import type { HeroSlide } from "@/types";

const INTERVAL_MS = 6000;

export function HeroCarousel({
  slides,
  title,
}: {
  slides: HeroSlide[];
  title: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const playing = !userPaused && !reducedMotion;

  useEffect(() => {
    if (!playing || interacting) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing, interacting, slides.length]);

  const go = (delta: number) =>
    setIndex((i) => (i + delta + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="School highlights"
      className="relative isolate h-[70svh] min-h-96 overflow-hidden bg-navy"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}>
      <h1 className="sr-only">{title}</h1>
      <div aria-live={playing ? "off" : "polite"} className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={slide.image.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0",
            )}>
            <img
              src={slide.image.src}
              alt={slide.image.alt}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              className="size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy via-navy/70 to-transparent px-4 pb-20 pt-24 md:px-10">
              <p className="font-serif text-3xl font-bold text-navy-foreground md:text-5xl">
                {slide.title}
              </p>
              <p className="mt-2 max-w-2xl text-pretty text-lg text-navy-muted">
                {slide.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-4 flex items-center justify-between gap-4 px-4 md:px-10">
        <div className="flex gap-2">
          <Button
            variant="inverse"
            size="icon"
            onClick={() => go(-1)}
            aria-label="Previous slide">
            <Icon name="chevronLeft" />
          </Button>
          <Button
            variant="inverse"
            size="icon"
            onClick={() => go(1)}
            aria-label="Next slide">
            <Icon name="chevronRight" />
          </Button>
          {!reducedMotion ?
            <Button
              variant="inverse"
              size="icon"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}>
              <Icon name={userPaused ? "play" : "pause"} />
            </Button>
          : null}
        </div>
        <div className="hidden flex-wrap justify-end gap-1 sm:flex">
          {slides.map((slide, i) => (
            <button
              key={slide.image.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}: ${slide.title}`}
              aria-current={i === index ? "true" : undefined}
              className="flex size-6 items-center justify-center">
              <span
                className={cn(
                  "block h-2 rounded-full transition-all",
                  i === index ? "w-5 bg-navy-foreground" : "w-2 bg-navy-muted",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
