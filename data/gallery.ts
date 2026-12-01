import type { GalleryImage } from "@/types";
import { factory, machines, stock } from "./images";
import { products } from "./products";

/**
 * Gallery images. Add factory, godown, packing and dispatch photographs here
 * (files in /public/images/gallery/) and they appear under their category.
 */
const productShots: GalleryImage[] = products.map((p) => ({
  src: p.image,
  alt: p.imageAlt,
  caption: p.name,
  category: "Product Granules",
  width: 1024,
  height: 1024,
}));

const closeups: GalleryImage[] = [
  ["closeup-blue", "Blue granules, close-up"],
  ["closeup-milky", "Milky white PP, close-up"],
  ["closeup-black", "Black PP, close-up"],
  ["closeup-green", "Green PP, close-up"],
  ["closeup-red", "Red PP, close-up"],
  ["closeup-natural", "Natural white PP, close-up"],
  ["closeup-grey", "Reprocessed HDPE, close-up"],
].map(([file, caption]) => ({
  src: `/images/sections/${file}.webp`,
  alt: `${caption} showing individual cut granules`,
  caption,
  category: "Product Granules" as const,
  width: 1600,
  height: 900,
}));

const scene = (img: { src: string; alt: string }, caption: string, category: GalleryImage["category"]): GalleryImage => ({
  src: img.src,
  alt: img.alt,
  caption,
  category,
  width: 1600,
  height: 900,
});

const machineShots: GalleryImage[] = [
  { ...factory.lineWide, caption: "Extrusion line and cooling trough", category: "Manufacturing" },
  { ...factory.lineHopper, caption: "Extruder with feed hopper", category: "Manufacturing" },
  { ...machines.crusherBlue, caption: "Crusher — blue PP regrind", category: "Manufacturing" },
  { ...machines.washing, caption: "PP washing machine", category: "Manufacturing" },
  { ...machines.crusherMilky, caption: "Crusher — milky PP", category: "Manufacturing" },
  { ...machines.crusherCp, caption: "Crushing PP copolymer", category: "Manufacturing" },
  { ...machines.crusherBlueOutput, caption: "Blue PP regrind output", category: "Manufacturing" },
];

const scenes: GalleryImage[] = [
  scene(stock.machineryPanel, "Processing machinery", "Manufacturing"),
  scene(stock.machineOperator, "Automated machinery", "Manufacturing"),
  scene(stock.machineryTeam, "Production line", "Manufacturing"),
  scene(stock.factoryHall, "Factory hall", "Manufacturing"),
  scene(stock.baledBottles, "Baled plastic feedstock", "Raw Materials"),
  scene(stock.scrapSack, "Sorted plastic scrap", "Raw Materials"),
  scene(stock.sorting, "Compacted plastic feedstock", "Raw Materials"),
  scene(stock.sacksGodown, "Sacks in the godown", "Godown"),
  scene(stock.sacksStacked, "Stacked material sacks", "Godown"),
  scene(stock.forklift, "Warehouse storage", "Godown"),
  scene(stock.warehouse, "Organised storage", "Packing"),
  scene(stock.truckLoaded, "Loaded for dispatch", "Dispatch"),
  scene(stock.truckLoading, "Sacks ready for dispatch", "Dispatch"),
  scene(stock.truckWhiteSacks, "Bulk dispatch", "Dispatch"),
  scene(stock.caps, "PP caps feedstock", "Raw Materials"),
  scene(stock.shreddedSorting, "Crushed plastic feedstock", "Raw Materials"),
  scene(stock.cratesWarehouse, "Crates and pallets in storage", "Godown"),
];

export const galleryImages: GalleryImage[] = [
  ...machineShots,
  scenes[0],
  closeups[0],
  scenes[11],
  scenes[7],
  ...productShots.slice(0, 3),
  scenes[1],
  scenes[4],
  scenes[12],
  scenes[8],
  ...productShots.slice(3),
  scenes[2],
  scenes[5],
  scenes[9],
  scenes[13],
  scenes[3],
  scenes[6],
  scenes[10],
  scenes[14],
  scenes[15],
  scenes[16],
  ...closeups.slice(1),
];
