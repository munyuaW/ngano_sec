import { useEffect, useRef, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { assetUrl } from "@/lib/nav";
import type { ImageAsset } from "@/types";

interface LightboxProps {
  images: ImageAsset[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export function Lightbox({ images, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + images.length) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const image = index !== null ? images[index] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={() => onChange(null)}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onChange(null);
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-4">
      {image ?
        <figure className="flex flex-col items-center gap-3">
          <img
            src={assetUrl(image.src)}
            alt={image.alt}
            className="max-h-[80vh] max-w-[92vw] rounded-lg object-contain"
          />
          <figcaption className="text-center text-navy-foreground">
            {image.alt}
            <span className="ml-2 text-navy-muted">
              ({(index ?? 0) + 1} of {images.length})
            </span>
          </figcaption>
          <div className="flex gap-2">
            <Button
              variant="inverse"
              size="icon"
              onClick={() => step(-1)}
              aria-label="Previous photo">
              <Icon name="chevronLeft" />
            </Button>
            <Button
              variant="inverse"
              size="icon"
              onClick={() => onChange(null)}
              aria-label="Close photo viewer"
              autoFocus>
              <Icon name="close" />
            </Button>
            <Button
              variant="inverse"
              size="icon"
              onClick={() => step(1)}
              aria-label="Next photo">
              <Icon name="chevronRight" />
            </Button>
          </div>
        </figure>
      : null}
    </dialog>
  );
}
