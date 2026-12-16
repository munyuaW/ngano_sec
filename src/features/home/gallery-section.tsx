import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { assetUrl } from "@/lib/nav";
import type { ImageAsset } from "@/types";
import { Lightbox } from "./lightbox";

const INITIAL_COUNT = 12;

export function GallerySection({ images }: { images: ImageAsset[] }) {
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visible = showAll ? images : images.slice(0, INITIAL_COUNT);

  return (
    <Section
      id="gallery"
      title="Gallery"
      description="Moments from classrooms, competitions and celebrations.">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {visible.map((image, i) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`View larger: ${image.alt}`}
              className="group block w-full overflow-hidden rounded-lg">
              <img
                src={assetUrl(image.src)}
                alt=""
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      {images.length > INITIAL_COUNT ?
        <Button
          variant="outline"
          onClick={() => setShowAll((s) => !s)}
          className="self-center">
          {showAll ? "Show fewer photos" : `Show all ${images.length} photos`}
        </Button>
      : null}
      <Lightbox images={images} index={activeIndex} onChange={setActiveIndex} />
    </Section>
  );
}
