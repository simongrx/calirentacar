import { useEffect, useRef, useState } from 'react';

interface ImageSequence {
  images: HTMLImageElement[];
  loadedCount: number;
}

/**
 * Preloads a fixed list of image URLs into HTMLImageElements for canvas
 * scrubbing. `urls` must be stable (module-level array) so preloading runs once.
 * Returns the image elements (may not all be `complete` yet) and how many have
 * finished loading, so callers can redraw as frames arrive.
 */
export function useImageSequence(urls: string[]): ImageSequence {
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  if (imagesRef.current.length === 0) {
    imagesRef.current = urls.map((url) => {
      const img = new Image();
      img.src = url;
      return img;
    });
  }

  useEffect(() => {
    let cancelled = false;
    let count = 0;
    const bump = () => {
      if (cancelled) return;
      count += 1;
      setLoadedCount(count);
    };

    imagesRef.current.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        bump();
      } else {
        img.addEventListener('load', bump, { once: true });
        img.addEventListener('error', bump, { once: true });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [urls]);

  return { images: imagesRef.current, loadedCount };
}
