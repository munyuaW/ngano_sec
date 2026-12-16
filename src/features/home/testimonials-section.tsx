import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import type { Testimonial } from "@/types";

export function TestimonialsSection({ items }: { items: Testimonial[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const card = list.querySelector("li");
    list.scrollBy({
      left: direction * ((card?.clientWidth ?? 320) + 24),
      behavior: "smooth",
    });
  };

  return (
    <Section
      title="Alumni Voices"
      description="Former students on what Ngano meant to them.">
      <div className="flex flex-col gap-4">
        <ul
          ref={listRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {items.map((person) => (
            <li
              key={person.name}
              className="flex w-80 shrink-0 snap-start flex-col gap-5 rounded-(--radius-card) bg-navy p-6 text-navy-muted md:w-96">
              <figure className="flex h-full flex-col gap-5">
                <Icon name="quote" size={32} className="text-accent" />
                <blockquote className="flex-1 text-pretty text-lg leading-relaxed text-navy-foreground">
                  <p>{person.quote}</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <img
                    src={person.image.src}
                    alt={person.image.alt}
                    loading="lazy"
                    className="size-14 rounded-full object-cover"
                  />
                  <span className="flex flex-col">
                    <span className="font-semibold text-navy-foreground">
                      {person.name}
                    </span>
                    <span className="text-sm">
                      Class of {person.classYear} · {person.currentRole}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll(-1)}
            aria-label="Previous testimonials">
            <Icon name="chevronLeft" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll(1)}
            aria-label="Next testimonials">
            <Icon name="chevronRight" />
          </Button>
        </div>
      </div>
    </Section>
  );
}
