import { stateRoundNeckDesigns } from "./designer-themes";
import { categoryImages, categoryOrder, categoryStyles, colorHex, type PoloDesignId, type ProductCategory } from "./elphino-constants";

export { categoryImages, categoryOrder, categoryStyles, colorHex, type PoloDesignId, type ProductCategory };

const productImages = {
  youthPolo01: "/images/elphino/polos/youth-v1/polo-01-motion.png",
  youthPolo02: "/images/elphino/polos/youth-v1/polo-02-pixel.png",
  youthPolo03: "/images/elphino/polos/youth-v1/polo-03-brush.png",
  youthPolo04: "/images/elphino/polos/youth-v1/polo-04-fluid.png",
  youthPolo05: "/images/elphino/polos/youth-v1/polo-05-orbit.png",
  youthPolo06: "/images/elphino/polos/youth-v1/polo-06-stream.png",
  youthPolo07: "/images/elphino/polos/youth-v1/polo-07-signal.png",
  youthPolo08: "/images/elphino/polos/youth-v1/polo-08-canopy.png",
  youthPolo09: "/images/elphino/polos/youth-v1/polo-09-after-dark.png",
  youthPolo10: "/images/elphino/polos/youth-v1/polo-10-wave.png",
  sagePolo: "/images/elphino/collections/product-polo-sage-v3.png",
  lavenderPolo: "/images/elphino/collections/product-polo-lavender-v3.png",
  creamTee: "/images/elphino/collections/product-tee-cream-v3.png",
  cobaltTee: "/images/elphino/collections/product-tee-cobalt-v3.png",
  yellowShirt: "/images/elphino/collections/product-shirt-yellow-v3.png",
  tealShirt: "/images/elphino/collections/product-shirt-teal-v3.png",
  rustHoodie: "/images/elphino/collections/product-hoodie-rust-v3.png",
  ecruJeans: "/images/elphino/collections/product-jeans-ecru-v3.png",
  oliveTrousers: "/images/elphino/collections/product-trousers-olive-v3.png",
} as const;

export type ElphinoProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  style: string;
  price: number;
  colors: string[];
  sizes: string[];
  fit: "Slim" | "Regular" | "Relaxed" | "Oversized";
  image: string;
  backImage?: string;
  colorImages?: Record<string, string>;
  /** Back view per color. Falls back to backImage. */
  colorBackImages?: Record<string, string>;
  /** Shared detail and showcase images shown after front and back in the gallery. */
  detailImages?: { src: string; label: string }[];
  /** Designer collection this product belongs to, e.g. "botanica". */
  collection?: string;
  description?: string;
  poloDesign?: PoloDesignId;
  designConcept?: string;
  designTechnique?: "Screen Print" | "Thread Work" | "Tonal Print" | "Embroidery" | "Woven Patch";
  status?: "NEW" | "LIMITED";
  inStock: boolean;
  createdRank: number;
  brandPlacement?: {
    front: string;
    back: string;
  };
};

// Development-only fixtures. Replace with active Neon inventory before launch.
const baseElphinoProducts: ElphinoProduct[] = [
  { id: "dev-polo-01", name: "Elphino Motion Arc Polo", category: "Polos", style: "Designer", price: 24, colors: ["Cobalt", "Navy", "Cream", "Charcoal"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo01, colorImages: { Cobalt: productImages.youthPolo01, Navy: "/images/elphino/polos/youth-v1/variants/polo-01/navy.png", Cream: "/images/elphino/polos/youth-v1/variants/polo-01/cream.png", Charcoal: "/images/elphino/polos/youth-v1/variants/polo-01/charcoal.png" }, poloDesign: "beach", designConcept: "Motion Concept", designTechnique: "Thread Work", status: "NEW", inStock: true, createdRank: 18 },
  { id: "dev-polo-02", name: "Elphino Pixel Rush Polo", category: "Polos", style: "Designer", price: 24, colors: ["Charcoal", "Navy", "Cobalt", "Cream"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo02, colorImages: { Charcoal: productImages.youthPolo02, Navy: "/images/elphino/polos/youth-v1/variants/polo-02/navy.png", Cobalt: "/images/elphino/polos/youth-v1/variants/polo-02/cobalt.png", Cream: "/images/elphino/polos/youth-v1/variants/polo-02/cream.png" }, poloDesign: "city", designConcept: "Digital Energy", designTechnique: "Embroidery", status: "NEW", inStock: true, createdRank: 17 },
  { id: "dev-polo-03", name: "Elphino Brush Voltage Polo", category: "Polos", style: "Printed", price: 23, colors: ["Cream", "Cobalt", "Charcoal", "Sky Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo03, colorImages: { Cream: productImages.youthPolo03, Cobalt: "/images/elphino/polos/youth-v1/variants/polo-03/cobalt.png", Charcoal: "/images/elphino/polos/youth-v1/variants/polo-03/charcoal.png", "Sky Blue": "/images/elphino/polos/youth-v1/variants/polo-03/sky-blue.png" }, poloDesign: "forest", designConcept: "Art Studio Concept", designTechnique: "Screen Print", inStock: true, createdRank: 16 },
  { id: "dev-polo-04", name: "Elphino Liquid Chrome Polo", category: "Polos", style: "Designer", price: 25, colors: ["Burgundy", "Charcoal", "Navy", "Rust"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Slim", image: productImages.youthPolo04, colorImages: { Burgundy: productImages.youthPolo04, Charcoal: "/images/elphino/polos/youth-v1/variants/polo-04/charcoal.png", Navy: "/images/elphino/polos/youth-v1/variants/polo-04/navy.png", Rust: "/images/elphino/polos/youth-v1/variants/polo-04/rust.png" }, poloDesign: "waterfall", designConcept: "Future Fluid Concept", designTechnique: "Screen Print", status: "LIMITED", inStock: true, createdRank: 15 },
  { id: "dev-polo-05", name: "Elphino Solar Orbit Polo", category: "Polos", style: "Designer", price: 23, colors: ["Butter Yellow", "Cream", "Sage", "Sky Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo05, colorImages: { "Butter Yellow": productImages.youthPolo05, Cream: "/images/elphino/polos/youth-v1/variants/polo-05/cream.png", Sage: "/images/elphino/polos/youth-v1/variants/polo-05/sage.png", "Sky Blue": "/images/elphino/polos/youth-v1/variants/polo-05/sky-blue.png" }, poloDesign: "ocean", designConcept: "Solar Energy Concept", designTechnique: "Thread Work", inStock: true, createdRank: 14 },
  { id: "dev-polo-06", name: "Elphino Streamline Polo", category: "Polos", style: "Designer", price: 25, colors: ["Navy", "Charcoal", "Cobalt", "Cream"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo06, colorImages: { Navy: productImages.youthPolo06, Charcoal: "/images/elphino/polos/youth-v1/variants/polo-06/charcoal.png", Cobalt: "/images/elphino/polos/youth-v1/variants/polo-06/cobalt.png", Cream: "/images/elphino/polos/youth-v1/variants/polo-06/cream.png" }, poloDesign: "night-city", designConcept: "Speed Line Concept", designTechnique: "Thread Work", status: "LIMITED", inStock: true, createdRank: 13 },
  { id: "dev-polo-07", name: "Elphino Signal Script Polo", category: "Polos", style: "Minimal", price: 23, colors: ["Sage", "Cream", "Charcoal", "Sky Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Relaxed", image: productImages.youthPolo07, colorImages: { Sage: productImages.youthPolo07, Cream: "/images/elphino/polos/youth-v1/variants/polo-07/cream.png", Charcoal: "/images/elphino/polos/youth-v1/variants/polo-07/charcoal.png", "Sky Blue": "/images/elphino/polos/youth-v1/variants/polo-07/sky-blue.png" }, poloDesign: "mountain", designConcept: "Signal Concept", designTechnique: "Embroidery", inStock: true, createdRank: 12 },
  { id: "dev-polo-08", name: "Elphino Shadow Canopy Polo", category: "Polos", style: "Printed", price: 23, colors: ["Forest Green", "Sage", "Charcoal", "Sand"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Relaxed", image: productImages.youthPolo08, colorImages: { "Forest Green": productImages.youthPolo08, Sage: "/images/elphino/polos/youth-v1/variants/polo-08/sage.png", Charcoal: "/images/elphino/polos/youth-v1/variants/polo-08/charcoal.png", Sand: "/images/elphino/polos/youth-v1/variants/polo-08/sand.png" }, poloDesign: "tropical", designConcept: "Urban Nature Concept", designTechnique: "Tonal Print", inStock: true, createdRank: 11 },
  { id: "dev-polo-09", name: "Elphino Neon District Polo", category: "Polos", style: "Designer", price: 24, colors: ["Charcoal", "Navy", "Burgundy", "Cobalt"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.youthPolo09, colorImages: { Charcoal: productImages.youthPolo09, Navy: "/images/elphino/polos/youth-v1/variants/polo-09/navy.png", Burgundy: "/images/elphino/polos/youth-v1/variants/polo-09/burgundy.png", Cobalt: "/images/elphino/polos/youth-v1/variants/polo-09/cobalt.png" }, poloDesign: "rain", designConcept: "Night City Concept", designTechnique: "Thread Work", inStock: true, createdRank: 10 },
  { id: "dev-polo-10", name: "Elphino Electric Tide Polo", category: "Polos", style: "Printed", price: 24, colors: ["Sky Blue", "Cobalt", "Cream", "Navy"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Slim", image: productImages.youthPolo10, colorImages: { "Sky Blue": productImages.youthPolo10, Cobalt: "/images/elphino/polos/youth-v1/variants/polo-10/cobalt.png", Cream: "/images/elphino/polos/youth-v1/variants/polo-10/cream.png", Navy: "/images/elphino/polos/youth-v1/variants/polo-10/navy.png" }, poloDesign: "desert", designConcept: "Electric Ocean Concept", designTechnique: "Screen Print", inStock: true, createdRank: 9 },
  { id: "dev-tee-01", name: "Elphino Offset Form Tee", category: "Round Necks", style: "Graphic", price: 18, colors: ["Cream", "Cobalt"], sizes: ["S", "M", "L", "XL"], fit: "Oversized", image: productImages.creamTee, status: "NEW", inStock: true, createdRank: 8 },
  { id: "dev-tee-02", name: "Elphino Shoulder Sketch Tee", category: "Round Necks", style: "Minimal", price: 19, colors: ["Cobalt"], sizes: ["S", "M", "L"], fit: "Relaxed", image: productImages.cobaltTee, inStock: false, createdRank: 3 },
  { id: "dev-shirt-01", name: "Elphino Micro Mark Cotton Shirt", category: "Shirts", style: "Printed", price: 22, colors: ["Butter Yellow"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: productImages.yellowShirt, status: "NEW", inStock: true, createdRank: 7 },
  { id: "dev-shirt-02", name: "Elphino Sunset Panel Shirt", category: "Shirts", style: "Designer", price: 24, colors: ["Teal", "Coral"], sizes: ["M", "L", "XL"], fit: "Relaxed", image: productImages.tealShirt, inStock: true, createdRank: 2 },
  { id: "zen-samurai-off-white", name: "Elphino Blossom Ronin Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Off White"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/off-white/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/off-white/back.webp", designConcept: "Zen Samurai · Blossom Ronin", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 55 },
  { id: "zen-samurai-sand-beige", name: "Elphino Bamboo Wanderer Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Sand Beige"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/sand-beige/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/sand-beige/back.webp", designConcept: "Zen Samurai · Bamboo Wanderer", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 54 },
  { id: "zen-samurai-dusty-rose", name: "Elphino Crimson Enso Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Dusty Rose"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/dusty-rose/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/dusty-rose/back.webp", designConcept: "Zen Samurai · Crimson Enso", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 53 },
  { id: "zen-samurai-olive-green", name: "Elphino Silent Brush Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Olive Green"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/olive-green/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/olive-green/back.webp", designConcept: "Zen Samurai · Silent Brush", designTechnique: "Screen Print", inStock: true, createdRank: 52 },
  { id: "zen-samurai-mustard-yellow", name: "Elphino Torii Sentinel Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Mustard Yellow"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/mustard-yellow/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/mustard-yellow/back.webp", designConcept: "Zen Samurai · Torii Sentinel", designTechnique: "Screen Print", inStock: true, createdRank: 51 },
  { id: "zen-samurai-terracotta", name: "Elphino Flame Duel Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Terracotta"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/terracotta/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/terracotta/back.webp", designConcept: "Zen Samurai · Flame Duel", designTechnique: "Screen Print", inStock: true, createdRank: 50 },
  { id: "zen-samurai-teal-blue", name: "Elphino Moonlit Ronin Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Teal Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/teal-blue/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/teal-blue/back.webp", designConcept: "Zen Samurai · Moonlit Ronin", designTechnique: "Screen Print", inStock: true, createdRank: 49 },
  { id: "zen-samurai-plum-purple", name: "Elphino Stillness Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Plum Purple"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/plum-purple/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/plum-purple/back.webp", designConcept: "Zen Samurai · Stillness", designTechnique: "Screen Print", inStock: true, createdRank: 48 },
  { id: "zen-samurai-slate-gray", name: "Elphino Mist Warrior Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Slate Gray"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/slate-gray/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/slate-gray/back.webp", designConcept: "Zen Samurai · Mist Warrior", designTechnique: "Screen Print", inStock: true, createdRank: 47 },
  { id: "zen-samurai-charcoal-black", name: "Elphino Rain Sentinel Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Charcoal Black"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/zen-samurai/charcoal-black/front.webp", backImage: "/assets/elphino/designer-themes/zen-samurai/charcoal-black/back.webp", designConcept: "Zen Samurai · Rain Sentinel", designTechnique: "Screen Print", inStock: true, createdRank: 46 },
  { id: "geocraft-off-white", name: "Elphino GeoCraft Stag Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Off White"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/off-white/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/off-white/back.webp", designConcept: "GeoCraft · Stag Geometry", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 65 },
  { id: "geocraft-sand-beige", name: "Elphino GeoCraft Wolf Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Sand Beige"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/sand-beige/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/sand-beige/back.webp", designConcept: "GeoCraft · Wolf Geometry", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 64 },
  { id: "geocraft-dusty-rose", name: "Elphino GeoCraft Eagle Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Dusty Rose"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/dusty-rose/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/dusty-rose/back.webp", designConcept: "GeoCraft · Eagle Geometry", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 63 },
  { id: "geocraft-olive-green", name: "Elphino GeoCraft Lion Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Olive Green"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/olive-green/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/olive-green/back.webp", designConcept: "GeoCraft · Lion Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 62 },
  { id: "geocraft-mustard-yellow", name: "Elphino GeoCraft Elephant Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Mustard Yellow"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/mustard-yellow/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/mustard-yellow/back.webp", designConcept: "GeoCraft · Elephant Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 61 },
  { id: "geocraft-terracotta", name: "Elphino GeoCraft Tiger Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Terracotta"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/terracotta/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/terracotta/back.webp", designConcept: "GeoCraft · Tiger Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 60 },
  { id: "geocraft-teal-blue", name: "Elphino GeoCraft Owl Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Teal Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/teal-blue/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/teal-blue/back.webp", designConcept: "GeoCraft · Owl Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 59 },
  { id: "geocraft-plum-purple", name: "Elphino GeoCraft Summit Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Plum Purple"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/plum-purple/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/plum-purple/back.webp", designConcept: "GeoCraft · Summit Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 58 },
  { id: "geocraft-slate-gray", name: "Elphino GeoCraft Bull Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Slate Gray"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/slate-gray/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/slate-gray/back.webp", designConcept: "GeoCraft · Bull Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 57 },
  { id: "geocraft-charcoal-black", name: "Elphino GeoCraft Fox Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Charcoal Black"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/geocraft/charcoal-black/front.webp", backImage: "/assets/elphino/designer-themes/geocraft/charcoal-black/back.webp", designConcept: "GeoCraft · Fox Geometry", designTechnique: "Screen Print", inStock: true, createdRank: 56 },
  { id: "cosmic-journey-cosmic-black", name: "Elphino Lunar Voyager Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Cosmic Black"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/cosmic-black/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/cosmic-black/back.webp", designConcept: "Cosmic Journey · Lunar Voyager", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 75 },
  { id: "cosmic-journey-space-navy", name: "Elphino Spiral Galaxy Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Space Navy"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/space-navy/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/space-navy/back.webp", designConcept: "Cosmic Journey · Spiral Galaxy", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 74 },
  { id: "cosmic-journey-galaxy-purple", name: "Elphino Eclipse Horizon Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Galaxy Purple"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/galaxy-purple/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/galaxy-purple/back.webp", designConcept: "Cosmic Journey · Eclipse Horizon", designTechnique: "Screen Print", status: "NEW", inStock: true, createdRank: 73 },
  { id: "cosmic-journey-nebula-teal", name: "Elphino Orbital Drift Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Nebula Teal"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/nebula-teal/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/nebula-teal/back.webp", designConcept: "Cosmic Journey · Orbital Drift", designTechnique: "Screen Print", inStock: true, createdRank: 72 },
  { id: "cosmic-journey-stardust-maroon", name: "Elphino Red Planet Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Stardust Maroon"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/stardust-maroon/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/stardust-maroon/back.webp", designConcept: "Cosmic Journey · Red Planet", designTechnique: "Screen Print", inStock: true, createdRank: 71 },
  { id: "cosmic-journey-orbit-green", name: "Elphino Forest Signal Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Orbit Green"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/orbit-green/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/orbit-green/back.webp", designConcept: "Cosmic Journey · Forest Signal", designTechnique: "Screen Print", inStock: true, createdRank: 70 },
  { id: "cosmic-journey-cosmic-gray", name: "Elphino Planetary Orbit Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Cosmic Gray"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/cosmic-gray/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/cosmic-gray/back.webp", designConcept: "Cosmic Journey · Planetary Orbit", designTechnique: "Screen Print", inStock: true, createdRank: 69 },
  { id: "cosmic-journey-moon-rock-beige", name: "Elphino Launch Sequence Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Moon Rock Beige"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/moon-rock-beige/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/moon-rock-beige/back.webp", designConcept: "Cosmic Journey · Launch Sequence", designTechnique: "Screen Print", inStock: true, createdRank: 68 },
  { id: "cosmic-journey-supernova-orange", name: "Elphino Event Horizon Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Supernova Orange"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/supernova-orange/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/supernova-orange/back.webp", designConcept: "Cosmic Journey · Event Horizon", designTechnique: "Screen Print", inStock: true, createdRank: 67 },
  { id: "cosmic-journey-celestial-blue", name: "Elphino Celestial Mirror Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Celestial Blue"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/cosmic-journey/celestial-blue/front.webp", backImage: "/assets/elphino/designer-themes/cosmic-journey/celestial-blue/back.webp", designConcept: "Cosmic Journey · Celestial Mirror", designTechnique: "Screen Print", inStock: true, createdRank: 66 },
  { id: "hoodie-midnight-link", name: "Elphino Midnight Link Hoodie", category: "Hoodies", style: "Designer", price: 38, colors: ["Charcoal"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/midnight-link/front.webp", backImage: "/assets/elphino/hoodies/midnight-link/back.webp", designConcept: "Midnight City Link", designTechnique: "Thread Work", status: "NEW", inStock: true, createdRank: 30 },
  { id: "hoodie-botanica-ivory", name: "Elphino Botanica Ivory Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Cream"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/botanica-ivory/front.webp", backImage: "/assets/elphino/hoodies/botanica-ivory/back.webp", designConcept: "Botanica Ivory", designTechnique: "Embroidery", status: "NEW", inStock: true, createdRank: 44 },
  { id: "hoodie-alpine-moon", name: "Elphino Alpine Moon Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Navy"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/alpine-moon/front.webp", backImage: "/assets/elphino/hoodies/alpine-moon/back.webp", designConcept: "Alpine Moon", designTechnique: "Thread Work", status: "NEW", inStock: true, createdRank: 43 },
  { id: "hoodie-pinelands-path", name: "Elphino Pinelands Path Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Forest Green"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/pinelands-path/front.webp", backImage: "/assets/elphino/hoodies/pinelands-path/back.webp", designConcept: "Pinelands Path", designTechnique: "Embroidery", inStock: true, createdRank: 42 },
  { id: "hoodie-harborlight", name: "Elphino Harborlight Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Rust"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/harborlight/front.webp", backImage: "/assets/elphino/hoodies/harborlight/back.webp", designConcept: "Harborlight", designTechnique: "Embroidery", inStock: true, createdRank: 41 },
  { id: "hoodie-geo-peak-ivory", name: "Elphino Geo Peak Ivory Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Cream"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/geo-peak-ivory/front.webp", backImage: "/assets/elphino/hoodies/geo-peak-ivory/back.webp", designConcept: "Geo Peak Ivory", designTechnique: "Embroidery", inStock: true, createdRank: 40 },
  { id: "hoodie-wayfinder", name: "Elphino Wayfinder Hoodie", category: "Hoodies", style: "Designer", price: 39, colors: ["Navy"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/wayfinder/front.webp", backImage: "/assets/elphino/hoodies/wayfinder/back.webp", designConcept: "Wayfinder", designTechnique: "Screen Print", inStock: true, createdRank: 39 },
  { id: "hoodie-geo-peak-lavender", name: "Elphino Geo Peak Lavender Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Lavender"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/geo-peak-lavender/front.webp", backImage: "/assets/elphino/hoodies/geo-peak-lavender/back.webp", designConcept: "Geo Peak Lavender", designTechnique: "Woven Patch", inStock: true, createdRank: 38 },
  { id: "hoodie-garden-state", name: "Elphino Garden State Hoodie", category: "Hoodies", style: "Designer", price: 40, colors: ["Mustard"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/garden-state/front.webp", backImage: "/assets/elphino/hoodies/garden-state/back.webp", designConcept: "Garden State", designTechnique: "Woven Patch", inStock: true, createdRank: 37 },
  { id: "hoodie-zen-samurai", name: "Elphino Zen Samurai Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Charcoal"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/zen-samurai/front.webp", backImage: "/assets/elphino/hoodies/zen-samurai/back.webp", designConcept: "Zen Samurai", designTechnique: "Screen Print", inStock: true, createdRank: 36 },
  { id: "hoodie-cosmic-night", name: "Elphino Cosmic Night Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Navy"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/cosmic-night/front.webp", backImage: "/assets/elphino/hoodies/cosmic-night/back.webp", designConcept: "Cosmic Night", designTechnique: "Screen Print", inStock: true, createdRank: 35 },
  { id: "hoodie-urban-legends-olive", name: "Elphino Urban Legends Olive Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Olive"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/urban-legends-olive/front.webp", backImage: "/assets/elphino/hoodies/urban-legends-olive/back.webp", designConcept: "Urban Legends", designTechnique: "Screen Print", inStock: true, createdRank: 34 },
  { id: "hoodie-urban-legends-mauve", name: "Elphino Urban Legends Mauve Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Mauve"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/urban-legends-mauve/front.webp", backImage: "/assets/elphino/hoodies/urban-legends-mauve/back.webp", designConcept: "Urban Legends", designTechnique: "Screen Print", inStock: true, createdRank: 33 },
  { id: "hoodie-cosmic-journey-mauve", name: "Elphino Cosmic Journey Mauve Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Mauve"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/cosmic-journey-mauve/front.webp", backImage: "/assets/elphino/hoodies/cosmic-journey-mauve/back.webp", designConcept: "Cosmic Journey", designTechnique: "Screen Print", inStock: true, createdRank: 32 },
  { id: "hoodie-cosmic-journey-sand", name: "Elphino Cosmic Journey Sand Hoodie", category: "Hoodies", style: "Printed", price: 39, colors: ["Sand"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/hoodies/cosmic-journey-sand/front.webp", backImage: "/assets/elphino/hoodies/cosmic-journey-sand/back.webp", designConcept: "Cosmic Journey", designTechnique: "Screen Print", inStock: true, createdRank: 31 },
  { id: "dev-hoodie-01", name: "Elphino Contour Cotton Hoodie", category: "Hoodies", style: "Minimal", price: 25, colors: ["Rust"], sizes: ["S", "M", "L", "XL"], fit: "Relaxed", image: productImages.rustHoodie, status: "LIMITED", inStock: true, createdRank: 6 },
  { id: "dev-jean-01", name: "Elphino Cobalt-Seam Jean", category: "Jeans", style: "Straight", price: 25, colors: ["Ecru"], sizes: ["W28/L30", "W30/L30", "W32/L32", "W34/L32", "W36/L34"], fit: "Regular", image: productImages.ecruJeans, status: "NEW", inStock: true, createdRank: 4 },
  { id: "dev-trouser-01", name: "Elphino Artisan Stitch Trouser", category: "Trousers", style: "Straight", price: 24, colors: ["Olive"], sizes: ["W28/L30", "W30/L30", "W32/L32", "W34/L32", "W36/L34"], fit: "Regular", image: productImages.oliveTrousers, inStock: true, createdRank: 1 },
];

// Former Botanica tees, now part of the regular Round Necks collection.
const botanicaProducts: ElphinoProduct[] = [
  { id: "botanica-brown-earth", name: "Elphino Ancient Fern Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Brown Earth"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/brown-earth/front.webp", backImage: "/assets/elphino/designer-themes/botanica/brown-earth/back.webp", designConcept: "Ancient Fern", designTechnique: "Embroidery", status: "NEW", inStock: true, createdRank: 85 },
  { id: "botanica-bamboo-grove", name: "Elphino Bamboo Grove Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Bamboo Grove"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/bamboo-grove/front.webp", backImage: "/assets/elphino/designer-themes/botanica/bamboo-grove/back.webp", designConcept: "Bambusa Vulgaris", designTechnique: "Embroidery", status: "NEW", inStock: true, createdRank: 84 },
  { id: "botanica-ivory-palm", name: "Elphino Ivory Palm Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Ivory Palm"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/ivory-palm/front.webp", backImage: "/assets/elphino/designer-themes/botanica/ivory-palm/back.webp", designConcept: "Corypha Umbraculifera", designTechnique: "Embroidery", status: "NEW", inStock: true, createdRank: 83 },
  { id: "botanica-slate-agave", name: "Elphino Slate Agave Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Slate Agave"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/slate-agave/front.webp", backImage: "/assets/elphino/designer-themes/botanica/slate-agave/back.webp", designConcept: "Agave Americana", designTechnique: "Embroidery", inStock: true, createdRank: 82 },
  { id: "botanica-plum-thorne", name: "Elphino Plum Thorne Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Plum Thorne"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/plum-thorne/front.webp", backImage: "/assets/elphino/designer-themes/botanica/plum-thorne/back.webp", designConcept: "Euphorbia Tirucalli", designTechnique: "Embroidery", inStock: true, createdRank: 81 },
  { id: "botanica-deep-sea", name: "Elphino Deep Sea Coral Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Deep Sea"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/deep-sea/front.webp", backImage: "/assets/elphino/designer-themes/botanica/deep-sea/back.webp", designConcept: "Sea Fan Coral Plant", designTechnique: "Embroidery", inStock: true, createdRank: 80 },
  { id: "botanica-desert-seed", name: "Elphino Desert Seed Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Desert Seed"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/desert-seed/front.webp", backImage: "/assets/elphino/designer-themes/botanica/desert-seed/back.webp", designConcept: "Banksia Serrata", designTechnique: "Embroidery", inStock: true, createdRank: 79 },
  { id: "botanica-graphite-root", name: "Elphino Graphite Root Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Graphite Root"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/graphite-root/front.webp", backImage: "/assets/elphino/designer-themes/botanica/graphite-root/back.webp", designConcept: "Driftwood Root System", designTechnique: "Embroidery", inStock: true, createdRank: 78 },
  { id: "botanica-sage-nepenthes", name: "Elphino Sage Nepenthes Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Sage Nepenthes"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/sage-nepenthes/front.webp", backImage: "/assets/elphino/designer-themes/botanica/sage-nepenthes/back.webp", designConcept: "Nepenthes Rajah", designTechnique: "Embroidery", inStock: true, createdRank: 77 },
  { id: "botanica-golden-ochre", name: "Elphino Golden Ochre Bonsai Tee", category: "Round Necks", style: "Graphic", price: 24, colors: ["Golden Ochre"], sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular", image: "/assets/elphino/designer-themes/botanica/golden-ochre/front.webp", backImage: "/assets/elphino/designer-themes/botanica/golden-ochre/back.webp", designConcept: "Bonsai Juniper", designTechnique: "Embroidery", inStock: true, createdRank: 76 },
];

const botanicaColors = ["Ivory", "Sand Beige", "Forest Green", "Charcoal Black", "Space Navy"] as const;
const botanicaSlug: Record<(typeof botanicaColors)[number], string> = { Ivory: "ivory", "Sand Beige": "sand-beige", "Forest Green": "forest-green", "Charcoal Black": "charcoal-black", "Space Navy": "space-navy" };
function botanicaMedia(folder: string) {
  const base = `/assets/elphino/designer-themes/botanica-v2/${folder}`;
  return {
    colors: [...botanicaColors],
    image: `${base}/ivory-front.webp`,
    backImage: `${base}/ivory-back.webp`,
    colorImages: Object.fromEntries(botanicaColors.map((color) => [color, `${base}/${botanicaSlug[color]}-front.webp`])),
    colorBackImages: Object.fromEntries(botanicaColors.map((color) => [color, `${base}/${botanicaSlug[color]}-back.webp`])),
  };
}

// Botanica collection: one product per category, each available in five colorways.
const botanicaCollectionProducts: ElphinoProduct[] = [
  {
    id: "elphino-botanica-tropical-leaf-tee", name: "Elphino Tropical Leaf Round Neck", category: "Round Necks", style: "Graphic", price: 24, sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular",
    ...botanicaMedia("tee"),
    detailImages: [
      { src: "/assets/elphino/designer-themes/botanica-v2/tee/detail-1.webp", label: "Yarn and material" },
      { src: "/assets/elphino/designer-themes/botanica-v2/tee/detail-2.webp", label: "Inside construction" },
      { src: "/assets/elphino/designer-themes/botanica-v2/tee/detail-3.webp", label: "Complete showcase" },
    ],
    collection: "botanica", designConcept: "Botanica · Tropical Leaf", designTechnique: "Screen Print",
    description: "Monstera and palm leaves wrap the front and back of a soft round neck in a combed cotton blend (80% cotton, 20% polyester) with a loopback terry inside.",
    status: "NEW", inStock: true, createdRank: 40,
  },
  {
    id: "elphino-botanica-pine-forest-shirt", name: "Elphino Pine Forest Button-Up Shirt", category: "Shirts", style: "Designer", price: 24, sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular",
    ...botanicaMedia("shirt"),
    detailImages: [
      { src: "/assets/elphino/designer-themes/botanica-v2/shirt/detail-1.webp", label: "Fabric, yarn and inside" },
      { src: "/assets/elphino/designer-themes/botanica-v2/shirt/detail-2.webp", label: "Complete showcase" },
    ],
    collection: "botanica", designConcept: "Botanica · Pine Forest", designTechnique: "Screen Print",
    description: "A pine forest skyline rises from the hem of a short-sleeve button-up in cotton poplin, woven from combed compact ring-spun cotton with premium buttons.",
    status: "NEW", inStock: true, createdRank: 39,
  },
  {
    id: "elphino-botanica-tropical-leaf-hoodie", name: "Elphino Tropical Leaf Hoodie", category: "Hoodies", style: "Designer", price: 40, sizes: ["S", "M", "L", "XL", "XXL"], fit: "Regular",
    ...botanicaMedia("hoodie"),
    detailImages: [
      { src: "/assets/elphino/designer-themes/botanica-v2/hoodie/detail-1.webp", label: "Fabric, blend and inside" },
      { src: "/assets/elphino/designer-themes/botanica-v2/hoodie/detail-2.webp", label: "Cuff engineering" },
    ],
    collection: "botanica", designConcept: "Botanica · Tropical Leaf", designTechnique: "Screen Print",
    description: "Premium three-end French terry in 100% combed compact ring-spun cotton (300 ± 15 GSM) with an unbrushed loopback interior and double-layer 2x2 rib cuffs (95% cotton, 5% spandex).",
    status: "NEW", inStock: true, createdRank: 38,
  },
];

const stateRoundNeckProducts: ElphinoProduct[] = stateRoundNeckDesigns.map((design, index) => ({
  id: `state-round-neck-${design.id}`,
  name: `Elphino ${design.name} Round Neck`,
  category: "Round Necks",
  style: "Graphic",
  price: design.price,
  colors: design.colors,
  sizes: ["S", "M", "L", "XL", "XXL"],
  fit: "Regular",
  image: design.image,
  designConcept: `${design.stateName} · ${design.theme}`,
  designTechnique: "Screen Print",
  inStock: true,
  createdRank: -(index + 1),
}));

const elphinoBrandPlacement = {
  front: "Elphino elephant mark · centered below the front neckline",
  back: "ELPHINO wordmark · centered at the lower back hem",
} as const;

export const elphinoProducts: ElphinoProduct[] = [...baseElphinoProducts, ...botanicaProducts, ...botanicaCollectionProducts, ...stateRoundNeckProducts].map((product) => ({
  ...product,
  brandPlacement: elphinoBrandPlacement,
}));
