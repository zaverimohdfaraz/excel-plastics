/**
 * Central image registry. Every page reads images from here, so swapping in
 * real factory photographs means changing a path in one place.
 *
 * When Excel Plastics' own photographs arrive, drop them into
 * /public/images/sections/ and point the entries below at them.
 */

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const wide = { width: 1600, height: 900 } as const;

/**
 * Royalty-free Pexels photographs (Pexels License: free commercial use, no
 * attribution required). Served through Next.js image optimisation, so the
 * browser only ever loads them from this site's own domain.
 * Replace with Excel Plastics' own photographs as they become available.
 */
export function pexels(id: number, w = 1600, h = 900): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}

export const stock = {
  granulesInHand: { src: pexels(34286024), alt: "Recycled plastic granules held in a hand at a recycling facility", ...wide },
  machineOperator: { src: pexels(12951623), alt: "Heavy industrial machinery on a working factory floor", ...wide },
  machineryPanel: { src: pexels(27084598), alt: "Heavy machine parts in a working factory", ...wide },
  machineryTeam: { src: pexels(12951625), alt: "Worn industrial machine control panel", ...wide },
  factoryHall: { src: pexels(12951627), alt: "Spacious industrial factory hall with machinery", ...wide },
  automation: { src: pexels(633860), alt: "Industrial machinery with copper tubing and steel components", ...wide },
  sorting: { src: pexels(27312909), alt: "Compacted plastic waste ready for recycling", ...wide },
  baledBottles: { src: pexels(14370990), alt: "Stacked compressed plastic bottles at a recycling facility", ...wide },
  scrapSack: { src: pexels(15528035), alt: "Recycled plastic fragments in a sack", ...wide },
  sacksGodown: { src: pexels(27791127), alt: "Sacks stacked high in a warehouse", ...wide },
  sacksStacked: { src: pexels(21958120), alt: "Neatly stacked filled sacks in storage", ...wide },
  forklift: { src: pexels(4481326), alt: "Spacious warehouse with organised pallets and shelving", ...wide },
  warehouse: { src: pexels(4487363), alt: "Bright modern warehouse with pallets and storage racks", ...wide },
  truckLoaded: { src: pexels(15733306), alt: "Truck fully loaded with sacks in India", ...wide },
  truckLoading: { src: pexels(30751528), alt: "Cargo truck loaded with sacks", ...wide },
  truckWhiteSacks: { src: pexels(17358983), alt: "Truck loaded with sacks for transport", ...wide },
  crates: { src: pexels(35082584), alt: "Stacks of colourful plastic crates in a warehouse", ...wide },
  barrels: { src: pexels(12845179), alt: "Rows of blue plastic barrels stacked on pallets", ...wide },
  pipes: { src: pexels(5953666), alt: "Neatly stacked white plastic pipes in a manufacturing plant", ...wide },
  caps: { src: pexels(31115985), alt: "Pile of white PP plastic screw caps", ...wide },
  shreddedSorting: { src: pexels(3735205), alt: "Crushed plastic prepared for recycling", ...wide },
  cratesWarehouse: { src: pexels(7513430), alt: "Warehouse aisle between stacks of plastic crates and pallets", ...wide },
  cratesIndia: { src: pexels(40665800), alt: "Stacked plastic crates in West Bengal", ...wide },
  chairs: { src: pexels(33138547), alt: "Stack of colourful plastic chairs", ...wide },
} satisfies Record<string, SiteImage>;

/** Photographs of the crushers and washing machine used in PP reprocessing. */
const machine = (file: string, alt: string, width: number, height: number): SiteImage => ({
  src: `/images/machines/${file}.webp`,
  alt,
  width,
  height,
});

export const machines = {
  washing: machine("pp-washing-machine", "Belt-driven PP washing machine with flakes in the wash tank", 1010, 1580),
  crusherBlue: machine("crusher-blue", "Crusher discharging blue PP regrind", 1170, 1460),
  crusherBlueOutput: machine("crusher-blue-output", "Blue PP regrind collecting below a crusher", 1170, 1570),
  crusherMilky: machine("crusher-milky", "Crusher grinding milky white PP", 1170, 1420),
  crusherCp: machine("crusher-cp", "Crusher grinding PP copolymer scrap", 1170, 1520),
};

/** Excel Plastics factory imagery (extrusion line, tin-shed works, white PP sacks). */
export const factory = {
  lineWide: { src: "/images/factory/extrusion-line-wide.webp", alt: "Plastic recycling extrusion line with hopper, cooling trough and white PP sacks", width: 1672, height: 941 },
  lineHopper: { src: "/images/factory/extrusion-line-hopper.webp", alt: "Extruder with feed hopper and yellow motor, strands running through the water-cooling trough", width: 1672, height: 941 },
} satisfies Record<string, SiteImage>;

export const images = {
  hero: factory.lineWide,
  heroSecondary: {
    src: "/images/products/pp-milky-white.webp",
    alt: "Heap of milky white reprocessed PP granules",
    width: 1024,
    height: 1024,
  },
  about: machines.crusherCp,
  sourcing: stock.caps,
  process: factory.lineHopper,
  quality: {
    src: "/images/sections/closeup-natural.webp",
    alt: "Natural translucent PP granules showing colour and surface finish",
    ...wide,
  },
  dispatch: stock.truckLoaded,
  godown: stock.sacksGodown,
  custom: stock.factoryHall,
  cta: stock.forklift,
} satisfies Record<string, SiteImage>;

export const ogImage = { src: "/og/og-default.jpg", width: 1200, height: 630 } as const;
