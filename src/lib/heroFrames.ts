// Hero scroll-sequence frames live in /public/hero_frames as
// frame_000000.jpeg … frame_000038.jpeg (6-digit zero-padded).
// Source frames are 2560x1440; the hero canvas center-crops them to 2560x1153.

export const HERO_FRAME_COUNT = 39;

export const HERO_FRAME_WIDTH = 2560;
export const HERO_FRAME_DISPLAY_HEIGHT = 1153; // cropped display height

export const heroFrameUrls: string[] = Array.from(
  { length: HERO_FRAME_COUNT },
  (_, i) => `/hero_frames/frame_${String(i).padStart(6, '0')}.jpeg`
);
