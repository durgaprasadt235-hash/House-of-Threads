import { elphinoProducts } from "@/data/elphino-products";
import { PIECES_PER_THEME } from "@/lib/puzzle/rules";

export type PuzzleTheme = {
  slug: string;
  name: string;
  tagline: string;
  art: string;
  href: string;
  pieces: { position: number; id: string; name: string; price: number; image: string }[];
};

const sources = [
  { slug: "zen-samurai", name: "Zen Samurai", tagline: "Discipline, honour and calm strength.", prefix: "zen-samurai-" },
  { slug: "cosmic-journey", name: "Cosmic Journey", tagline: "Orbit, wonder and discovery.", prefix: "cosmic-journey-" },
  { slug: "geocraft", name: "GeoCraft", tagline: "Animals drawn in clean geometry.", prefix: "geocraft-" },
  { slug: "botanica", name: "Botanica", tagline: "Leaf, root and bloom in embroidery.", prefix: "botanica-" },
];

export const puzzleThemes: PuzzleTheme[] = sources.map((source) => ({
  slug: source.slug,
  name: source.name,
  tagline: source.tagline,
  art: `/assets/elphino/designer-landing/${source.slug}.webp`,
  href: `/elphino/designer-themes/${source.slug}`,
  pieces: elphinoProducts
    .filter((product) => product.id.startsWith(source.prefix))
    .slice(0, PIECES_PER_THEME)
    .map((product, index) => ({ position: index + 1, id: product.id, name: product.name, price: product.price, image: product.image })),
}));

export function getPuzzleThemeForProduct(productId: string) {
  for (const theme of puzzleThemes) {
    const piece = theme.pieces.find((item) => item.id === productId);
    if (piece) return { theme, piece };
  }
  return null;
}
