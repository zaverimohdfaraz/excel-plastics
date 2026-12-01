/**
 * Central image registry. Every page reads images from here, so swapping in
 * real factory photographs means changing a path in one place.
 *
 * SCENE images (hero, truck, godown, extrusion, sack) currently point to real
 * granule close-ups. When the exported photos arrive, drop them into
 * /public/images/sections/ and update the `src` below.
 */

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const wide = { width: 1600, height: 900 } as const;

export const images = {
  hero: {
    src: "/images/sections/closeup-blue.webp",
    alt: "Close-up of blue reprocessed plastic granules",
    ...wide,
  },
  heroSecondary: {
    src: "/images/products/pp-milky-white.webp",
    alt: "Heap of milky white reprocessed PP granules",
    width: 1024,
    height: 1024,
  },
  heroTertiary: {
    src: "/images/products/pp-black.webp",
    alt: "Heap of black reprocessed PP granules",
    width: 1024,
    height: 1024,
  },
  about: {
    src: "/images/sections/closeup-milky.webp",
    alt: "Milky white PP granules in close-up showing individual cut pellets",
    ...wide,
  },
  sourcing: {
    src: "/images/products/plastic-reprocess-material.webp",
    alt: "Assorted coloured reprocessed plastic granules",
    width: 1024,
    height: 1024,
  },
  process: {
    src: "/images/sections/closeup-grey.webp",
    alt: "Mottled grey reprocessed HDPE granules",
    ...wide,
  },
  quality: {
    src: "/images/sections/closeup-natural.webp",
    alt: "Natural translucent PP granules showing colour and surface finish",
    ...wide,
  },
  dispatch: {
    src: "/images/sections/closeup-black.webp",
    alt: "Black reprocessed PP granules ready for packing",
    ...wide,
  },
  custom: {
    src: "/images/sections/closeup-green.webp",
    alt: "Green PP granules close-up",
    ...wide,
  },
  cta: {
    src: "/images/sections/closeup-red.webp",
    alt: "Red PP granules close-up",
    ...wide,
  },
} satisfies Record<string, SiteImage>;

export const ogImage = { src: "/og/og-default.jpg", width: 1200, height: 630 } as const;
